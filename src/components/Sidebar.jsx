import React, { useState } from 'react';
import SettingsOverlay from './SettingsOverlay';

// Left workspace sidebar containing the settings button and global settings modal
const Sidebar = () => {
  // Controls whether the global settings modal overlay is visible
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="sidebar">
      {/* Icon-only settings trigger button sized via --settings-icon-size */}
      <button
        type="button"
        className="sidebar-settings-btn"
        onClick={() => setIsSettingsOpen(true)}
        aria-label="Settings"
        title="Settings"
      >
        ⚙️
      </button>

      {/* Single global settings modal replacing the three stacked tab modals */}
      <SettingsOverlay
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
};

export default Sidebar;