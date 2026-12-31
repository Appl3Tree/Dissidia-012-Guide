import { useCallback, useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import type {
  EditionMode,
  GuideMode,
  GuidePreferences,
  GuideStateV2,
  SyncConflict,
  SyncStatus,
  ThemeMode,
} from '../types/guide';
import {
  clearAnonLocalState,
  createEmptyState,
  hasAuthSessionHint,
  hasStoredLocalState,
  loadLocalState,
  saveLocalState,
  sanitizeState,
  setAuthSessionHint,
} from '../lib/storage';
import { THEME_STORAGE_KEY } from '../data/guideMeta';
import {
  IS_FIREBASE_CONFIGURED,
  loadCloudGuideState,
  saveCloudGuideState,
  subscribeAuth,
} from '../lib/firebase';
import { diffGuideStates, mergeGuideStates, statesEquivalent } from '../lib/syncEngine';

const SYNC_DEBOUNCE_MS = 900;

export function useGuideProgress() {
  const [state, setState] = useState<GuideStateV2>(() => loadLocalState(null));
  const [user, setUser] = useState<User | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    IS_FIREBASE_CONFIGURED ? 'idle' : 'local-only',
  );
  const [syncError, setSyncError] = useState<string | null>(null);
  const [conflict, setConflict] = useState<SyncConflict | null>(null);
  const [authSubscribed, setAuthSubscribed] = useState<boolean>(
    () => IS_FIREBASE_CONFIGURED && hasAuthSessionHint(),
  );

  const stateRef = useRef(state);
  stateRef.current = state;

  const userRef = useRef<User | null>(null);
  const authSeqRef = useRef(0);
  const hydratedUidRef = useRef<string | null>(null);
  const syncTimerRef = useRef<number | null>(null);

  const ensureAuthSubscribed = useCallback(() => {
    if (IS_FIREBASE_CONFIGURED) setAuthSubscribed(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (state.preferences.theme === 'dark') {
      root.classList.add('dark');
      root.dataset.theme = 'dark';
    } else {
      root.classList.remove('dark');
      root.dataset.theme = 'light';
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, state.preferences.theme);
    } catch {
      // Ignore storage errors
    }
  }, [state.preferences.theme]);

  const scheduleCloudPush = useCallback((next: GuideStateV2, uid: string, seq: number) => {
    if (!IS_FIREBASE_CONFIGURED) return;
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
    }
    syncTimerRef.current = window.setTimeout(async () => {
      syncTimerRef.current = null;
      if (authSeqRef.current !== seq || userRef.current?.uid !== uid) return;
      setSyncStatus('syncing');
      setSyncError(null);
      try {
        await saveCloudGuideState(uid, next);
        if (authSeqRef.current !== seq || userRef.current?.uid !== uid) return;
        setSyncStatus('synced');
      } catch {
        if (authSeqRef.current !== seq || userRef.current?.uid !== uid) return;
        setSyncStatus('error');
        setSyncError('Cloud sync could not complete. Your progress remains saved locally.');
      }
    }, SYNC_DEBOUNCE_MS);
  }, []);

  const commitState = useCallback(
    (updater: (prev: GuideStateV2) => GuideStateV2) => {
      const uid = userRef.current?.uid ?? null;
      const seq = authSeqRef.current;
      setState((prev) => {
        const next = sanitizeState({ ...updater(prev), updatedAt: Date.now() });
        stateRef.current = next;
        saveLocalState(next, uid);
        if (uid && hydratedUidRef.current === uid && !conflict) {
          scheduleCloudPush(next, uid, seq);
        }
        return next;
      });
    },
    [conflict, scheduleCloudPush],
  );

  useEffect(() => {
    if (!authSubscribed) return;
    const unsubscribe = subscribeAuth((nextUser) => {
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
        syncTimerRef.current = null;
      }
      authSeqRef.current += 1;
      const seq = authSeqRef.current;
      userRef.current = nextUser;
      setUser(nextUser);
      setConflict(null);
      setSyncError(null);

      if (!nextUser) {
        setAuthSessionHint(false);
        hydratedUidRef.current = null;
        const anonLocal = loadLocalState(null);
        stateRef.current = anonLocal;
        setState(anonLocal);
        setSyncStatus(IS_FIREBASE_CONFIGURED ? 'idle' : 'local-only');
        return;
      }

      setAuthSessionHint(true);
      const uid = nextUser.uid;
      hydratedUidRef.current = null;
      const scopedExists = hasStoredLocalState(uid);
      const scopedLocal = loadLocalState(uid);
      const anonLocal = loadLocalState(null);
      const adoptAnon = !scopedExists && (Object.keys(anonLocal.checked).length > 0 || anonLocal.notes.trim().length > 0);
      const localBaseline = scopedExists ? scopedLocal : adoptAnon ? anonLocal : createEmptyState(anonLocal.preferences);

      stateRef.current = localBaseline;
      setState(localBaseline);
      setSyncStatus('syncing');

      void (async () => {
        try {
          const cloud = await loadCloudGuideState(uid);
          if (authSeqRef.current !== seq || userRef.current?.uid !== uid) return;
          if (!cloud) {
            hydratedUidRef.current = uid;
            saveLocalState(localBaseline, uid);
            if (adoptAnon) clearAnonLocalState();
            await saveCloudGuideState(uid, localBaseline);
            if (authSeqRef.current !== seq || userRef.current?.uid !== uid) return;
            setSyncStatus('synced');
            return;
          }
          if (statesEquivalent(localBaseline, cloud)) {
            hydratedUidRef.current = uid;
            saveLocalState(cloud, uid);
            stateRef.current = cloud;
            setState(cloud);
            setSyncStatus('synced');
            return;
          }
          const diff = diffGuideStates(localBaseline, cloud);
          const localHasData =
            Object.keys(localBaseline.checked).length > 0 || localBaseline.notes.trim().length > 0;
          if (!localHasData) {
            hydratedUidRef.current = uid;
            saveLocalState(cloud, uid);
            stateRef.current = cloud;
            setState(cloud);
            setSyncStatus('synced');
            return;
          }
          if (diff.hasConflict) {
            setConflict({
              ownerUid: uid,
              authSeq: seq,
              localState: localBaseline,
              cloudState: cloud,
              onlyLocalIds: diff.onlyLocalIds,
              onlyCloudIds: diff.onlyCloudIds,
            });
            setSyncStatus('conflict');
            return;
          }
          const merged = mergeGuideStates(localBaseline, cloud);
          hydratedUidRef.current = uid;
          saveLocalState(merged, uid);
          if (adoptAnon) clearAnonLocalState();
          stateRef.current = merged;
          setState(merged);
          await saveCloudGuideState(uid, merged);
          if (authSeqRef.current !== seq || userRef.current?.uid !== uid) return;
          setSyncStatus('synced');
        } catch {
          if (authSeqRef.current !== seq || userRef.current?.uid !== uid) return;
          setSyncStatus('error');
          setSyncError('Unable to load cloud progress right now. Local progress is preserved.');
        }
      })();
    });

    return () => {
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
      unsubscribe();
    };
  }, [authSubscribed]);

  const resolveConflict = useCallback(
    async (choice: 'local' | 'cloud' | 'merge') => {
      if (!conflict) return;
      const { ownerUid, authSeq, localState, cloudState } = conflict;
      if (authSeqRef.current !== authSeq || userRef.current?.uid !== ownerUid) {
        setConflict(null);
        return;
      }
      const chosen =
        choice === 'local'
          ? localState
          : choice === 'cloud'
            ? cloudState
            : mergeGuideStates(localState, cloudState);
      const next = sanitizeState({ ...chosen, updatedAt: Date.now() });
      hydratedUidRef.current = ownerUid;
      saveLocalState(next, ownerUid);
      stateRef.current = next;
      setState(next);
      setConflict(null);
      setSyncStatus('syncing');
      setSyncError(null);
      try {
        await saveCloudGuideState(ownerUid, next);
        if (authSeqRef.current !== authSeq || userRef.current?.uid !== ownerUid) return;
        setSyncStatus('synced');
      } catch {
        if (authSeqRef.current !== authSeq || userRef.current?.uid !== ownerUid) return;
        setSyncStatus('error');
        setSyncError('Could not save your choice to the cloud right now. Your progress is still saved on this device.');
      }
    },
    [conflict],
  );

  const toggleItem = useCallback(
    (id: string) => {
      commitState((prev) => {
        const nextChecked = { ...prev.checked };
        if (nextChecked[id]) {
          delete nextChecked[id];
        } else {
          nextChecked[id] = true;
        }
        return { ...prev, checked: nextChecked };
      });
    },
    [commitState],
  );

  const setPreference = useCallback(
    <K extends keyof GuidePreferences>(key: K, value: GuidePreferences[K]) => {
      commitState((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, [key]: value },
      }));
    },
    [commitState],
  );

  const setTheme = useCallback((theme: ThemeMode) => setPreference('theme', theme), [setPreference]);
  const setEditionMode = useCallback(
    (mode: EditionMode) => setPreference('editionMode', mode),
    [setPreference],
  );
  const setGuideMode = useCallback(
    (mode: GuideMode) => setPreference('guideMode', mode),
    [setPreference],
  );
  const setSpoilerSafe = useCallback(
    (safe: boolean) => setPreference('spoilerSafe', safe),
    [setPreference],
  );

  const setNotes = useCallback(
    (notes: string) => {
      commitState((prev) => ({ ...prev, notes }));
    },
    [commitState],
  );

  const setLastVisitedStop = useCallback(
    (stopId: string) => {
      commitState((prev) => ({ ...prev, lastVisitedStopId: stopId }));
    },
    [commitState],
  );

  const replaceState = useCallback(
    (incoming: GuideStateV2) => {
      commitState(() => incoming);
    },
    [commitState],
  );

  const resetProgress = useCallback(() => {
    commitState((prev) => createEmptyState(prev.preferences));
  }, [commitState]);

  const forcePushCloud = useCallback(async () => {
    const uid = userRef.current?.uid;
    const seq = authSeqRef.current;
    if (!uid || !IS_FIREBASE_CONFIGURED || hydratedUidRef.current !== uid || conflict) return;
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      await saveCloudGuideState(uid, stateRef.current);
      if (authSeqRef.current !== seq || userRef.current?.uid !== uid) return;
      setSyncStatus('synced');
    } catch {
      if (authSeqRef.current !== seq || userRef.current?.uid !== uid) return;
      setSyncStatus('error');
      setSyncError('Manual cloud sync failed. Your progress remains saved locally.');
    }
  }, [conflict]);

  return {
    state,
    user,
    syncStatus,
    syncError,
    conflict,
    isFirebaseConfigured: IS_FIREBASE_CONFIGURED,
    toggleItem,
    setTheme,
    setEditionMode,
    setGuideMode,
    setSpoilerSafe,
    setNotes,
    setLastVisitedStop,
    replaceState,
    resetProgress,
    resolveConflict,
    forcePushCloud,
    ensureAuthSubscribed,
  };
}
