import React, { useState, useEffect, useCallback } from 'react';

// Standard black-and-white closed padlock icon
export const LockIcon = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="#111111"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="4" y="11" width="16" height="10" rx="2" fill="#111111" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

// Standard black-and-white open padlock icon
export const UnlockIcon = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="#111111"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="4" y="11" width="16" height="10" rx="2" fill="#ffffff" />
    <path d="M8 11V7a4 4 0 0 1 7.8-1.2" />
  </svg>
);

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

// Top-left panel header button that switches between black-and-white lock and unlock icons
export const PanelLockButton = ({ isLocked, onToggle }) => {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      onMouseDown={(e) => e.stopPropagation()}
      title={isLocked ? 'Unlock panel' : 'Lock panel in place'}
      aria-label={isLocked ? 'Unlock panel' : 'Lock panel in place'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        border: 'none',
        padding: '2px 6px 2px 0',
        marginRight: '4px',
        cursor: 'pointer',
      }}
    >
      {isLocked ? <LockIcon size={14} /> : <UnlockIcon size={14} />}
    </button>
  );
};

export default PanelLockButton;
