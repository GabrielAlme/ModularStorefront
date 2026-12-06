import React, { useState } from 'react';
import SettingsOverlay, {
  CustomBackgroundContent,
  AddTemplateContent,
  RequestPanelContent,
} from './SettingsOverlay';

const SETTINGS_TABS = [
  { id: 'customizer', icon: '🎨', label: 'Custom Background', component: CustomBackgroundContent },
  { id: 'presets', icon: '🖼️', label: 'Add Template', component: AddTemplateContent },
  //Unfinished
  //{ id: 'request', icon: '📥', label: 'Request New Panel', component: RequestPanelContent },
];

const Sidebar = ({ tabs = SETTINGS_TABS }) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || '');

  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];
  const ActiveTabComponent = currentTab?.component;

  return (
    <div className="sidebar">
      <button
        type="button"
        className="sidebar-settings-btn"
        onClick={() => setIsSettingsOpen(true)}
        aria-label="Settings"
        title="Settings"
      >
        ⚙️
      </button>

      <SettingsOverlay
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        tabs={tabs}
        activeTab={currentTab?.id}
        onSelectTab={setActiveTab}
      >
        {ActiveTabComponent && React.createElement(ActiveTabComponent)}
      </SettingsOverlay>
    </div>
  );
};

export default Sidebar;
