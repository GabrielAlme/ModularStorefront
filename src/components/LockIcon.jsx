import React from 'react';

// Closed black-and-white padlock icon component
const LockIcon = ({ className = 'panel-lock-icon' }) => (
  <svg
    className={className}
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

export default LockIcon;
