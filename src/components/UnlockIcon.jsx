import React from 'react';

// Open black-and-white padlock icon component
const UnlockIcon = ({ className = 'panel-lock-icon' }) => (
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
    <rect x="4" y="11" width="16" height="10" rx="2" fill="#ffffff" />
    <path d="M8 11V7a4 4 0 0 1 7.8-1.2" />
  </svg>
);

export default UnlockIcon;
