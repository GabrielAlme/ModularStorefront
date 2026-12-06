import React, { useState, useEffect, useCallback } from 'react';
import LockIcon from './LockIcon.jsx';
import UnlockIcon from './UnlockIcon.jsx';

// Builds a user-specific storage key so locked panels stay tied to the logged-in account
const getLockStorageKey = (user) => {
  const userKey = user?.id || user?.user_id || user?.email || user?.username;
  return userKey ? `workspace_locked_panels_${userKey}` : null;
};

// Hook to manage locked panel IDs for the currently logged-in user
export const usePanelLocks = (user, initialLockedIds = []) => {
  const storageKey = getLockStorageKey(user);

  // Loads saved locked panel IDs for this logged-in user on mount
  const [lockedMap, setLockedMap] = useState(() => {
    if (storageKey) {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) return JSON.parse(saved);
      } catch {
        // Fallback to initialLockedIds if storage cannot be parsed
      }
    }
    const map = {};
    initialLockedIds.forEach((id) => {
      map[id] = true;
    });
    return map;
  });

  // Reloads the lock state whenever the logged-in user changes
  useEffect(() => {
    if (!storageKey) {
      setLockedMap({});
      return;
    }
    try {
      const saved = localStorage.getItem(storageKey);
      setLockedMap(saved ? JSON.parse(saved) : {});
    } catch {
      setLockedMap({});
    }
  }, [storageKey]);

  // Persists lock changes for the logged-in user automatically
  useEffect(() => {
    if (!storageKey) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(lockedMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [storageKey, lockedMap]);

  // Returns true if the given panel ID is currently locked
  const isPanelLocked = useCallback(
    (panelId) => Boolean(user && lockedMap[panelId]),
    [user, lockedMap]
  );

  // Toggles the lock status of a specific panel ID (only when logged in)
  const togglePanelLock = useCallback(
    (panelId) => {
      if (!user) return;
      setLockedMap((prev) => ({
        ...prev,
        [panelId]: !prev[panelId],
      }));
    },
    [user]
  );

  return {
    lockedMap,
    isPanelLocked,
    togglePanelLock,
  };
};

// Top-left panel header button that switches between lock and unlock icon components
export const PanelLockButton = ({
  isLocked,
  onToggle,
  lockedLabel = 'Unlock panel',
  unlockedLabel = 'Lock panel in place',
}) => {
  const label = isLocked ? lockedLabel : unlockedLabel;

  return (
    <button
      type="button"
      className="panel-lock-btn"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      onMouseDown={(e) => e.stopPropagation()}
      title={label}
      aria-label={label}
    >
      {isLocked ? <LockIcon /> : <UnlockIcon />}
    </button>
  );
};

export default PanelLockButton;
