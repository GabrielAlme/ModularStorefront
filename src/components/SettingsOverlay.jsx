import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BACKGROUND_THEMES,
  PRESET_WALLPAPERS,
  applyThemePreset,
  applyCustomColor,
  applyCustomImage,
  clearAllBackgrounds,
} from './themes';

// Tab 1: Controls for built-in themes, solid colors, and custom image URLs
export const CustomBackgroundContent = () => {
  // Local state for the solid color picker and image URL text input
  const [customBgColor, setCustomBgColor] = useState('#F2EBDD');
  const [customImageUrl, setCustomImageUrl] = useState('');

  // Updates the workspace color immediately as the user picks a color
  const handleCustomColorChange = (e) => {
    const newHexValue = e.target.value;
    setCustomBgColor(newHexValue);
    applyCustomColor(newHexValue);
  };

  // Applies a direct HTTPS image URL to the workspace backdrop
  const handleCustomImageSubmit = (e) => {
    e.preventDefault();
    if (!customImageUrl.trim()) return;
    applyCustomImage(customImageUrl.trim());
  };

  return (
    <div>
      <h3 className="settings-viewport-header">Custom Background</h3>

      {/* Built-in theme preset buttons */}
      <div className="setting-group-card">
        <span className="setting-title">Basic Themes</span>
        <p className="setting-description" style={{ marginBottom: '12px' }}>
          Select a built-in palette theme for your workspace.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {Object.values(BACKGROUND_THEMES).map((theme) => (
            <button
              key={theme.id}
              type="button"
              className="theme-btn"
              onClick={() => applyThemePreset(theme.background, theme.textColor)}
            >
              {theme.title}
            </button>
          ))}
        </div>
      </div>

      {/* Custom solid background color picker */}
      <div className="setting-group-card setting-row-between">
        <div>
          <span className="setting-title">Solid Background Tone</span>
          <p className="setting-description">
            Choose any custom color; workspace text updates automatically for readability.
          </p>
        </div>
        <input
          type="color"
          className="color-input-circle"
          value={customBgColor}
          onChange={handleCustomColorChange}
          aria-label="Solid background tone"
        />
      </div>

      {/* Custom background image URL form */}
      <div className="setting-group-card">
        <form onSubmit={handleCustomImageSubmit}>
          <label className="setting-title" htmlFor="custom-image-url">
            Custom Background Image URL
          </label>
          <p className="setting-description" style={{ marginBottom: '10px' }}>
            Paste a direct HTTPS link to an image to set as your backdrop.
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              id="custom-image-url"
              type="text"
              className="image-url-field"
              placeholder="Paste direct image URL (https://...)"
              value={customImageUrl}
              onChange={(e) => setCustomImageUrl(e.target.value)}
            />
            <button type="submit" className="theme-btn">
              Apply Image
            </button>
          </div>
        </form>
      </div>

      {/* Reset button to restore default cream background */}
      <div className="setting-group-card setting-row-between">
        <div>
          <span className="setting-title">Reset Appearance</span>
          <p className="setting-description">Restore the default cream background.</p>
        </div>
        <button type="button" className="theme-btn danger" onClick={clearAllBackgrounds}>
          Reset Default
        </button>
      </div>
    </div>
  );
};

// Tab 2: Wallpaper template selector and backdrop reset controls
export const AddTemplateContent = () => {
  return (
    <div>
      <h3 className="settings-viewport-header">Add Template</h3>

      {/* Grid of clickable preset wallpaper cards */}
      <div className="setting-group-card">
        <span className="setting-title">Canvas Controls</span>
        <p className="setting-description">
          Load an instantly ready production layout template below:
        </p>

        <div className="bg-wallpaper-grid">
          {PRESET_WALLPAPERS.map((preset) => (
            <div
              key={preset.id}
              role="button"
              tabIndex={0}
              className="wallpaper-card"
              style={{ background: preset.background }}
              onClick={() => applyThemePreset(preset.background, preset.textColor)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  applyThemePreset(preset.background, preset.textColor);
                }
              }}
            >
              {preset.title}
            </div>
          ))}
        </div>
      </div>

      {/* Button to clear active wallpaper template */}
      <div className="setting-group-card setting-row-between">
        <div>
          <span className="setting-title">Clear Custom Backdrop</span>
          <p className="setting-description">
            Remove the active wallpaper template and restore default styling.
          </p>
        </div>
        <button type="button" className="theme-btn danger" onClick={clearAllBackgrounds}>
          Clear Custom Backdrop
        </button>
      </div>
    </div>
  );
};

// Tab 3: Form to submit requests for new custom panels
export const RequestPanelContent = () => {
  // Local state for the requested panel name and feedback banner
  const [panelTitle, setPanelTitle] = useState('');
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  // Validates input and displays confirmation feedback on submit
  const handleRequestPanel = (e) => {
    e.preventDefault();
    if (!panelTitle.trim()) {
      setStatusMessage({ type: 'error', text: 'Please provide a panel title.' });
      return;
    }
    setStatusMessage({
      type: 'success',
      text: `Success: Panel request for "${panelTitle.trim()}" sent to administration database review.`,
    });
    setPanelTitle('');
  };

  return (
    <div>
      <h3 className="settings-viewport-header">Request New Panel</h3>

      {/* Panel request submission card */}
      <div className="setting-group-card">
        <form onSubmit={handleRequestPanel}>
          <label className="setting-title" htmlFor="panel-title-input">
            Propose Custom Production Panel
          </label>
          <p className="setting-description" style={{ marginBottom: '12px' }}>
            Submit a request for a new widget or panel module to be added to the registry.
          </p>

          <input
            id="panel-title-input"
            type="text"
            className="image-url-field"
            value={panelTitle}
            onChange={(e) => {
              setPanelTitle(e.target.value);
              if (statusMessage.text) setStatusMessage({ type: '', text: '' });
            }}
            placeholder="Database Panel, Analytics Graph..."
          />

          {/* Submit button and inline status feedback */}
          <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button type="submit" className="theme-btn">
              Transmit Review Request
            </button>

            {statusMessage.text && (
              <span
                style={{
                  fontSize: '0.85rem',
                  color: statusMessage.type === 'error' ? '#f87171' : '#66c0f4',
                }}
              >
                {statusMessage.text}
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

// Dynamic tab registry: add any new tab object here and it automatically appears in the modal
export const SETTINGS_TABS = [
  {
    id: 'customizer',
    icon: '🎨',
    label: 'Custom Background',
    component: CustomBackgroundContent,
  },
  {
    id: 'presets',
    icon: '🖼️',
    label: 'Add Template',
    component: AddTemplateContent,
  },
  {
    id: 'request',
    icon: '📥',
    label: 'Request New Panel',
    component: RequestPanelContent,
  },
];

// Global modal shell that renders sidebar tab buttons and displays the active tab via children
const SettingsOverlay = ({
  isOpen,
  onClose,
  title = 'Settings',
  tabs = SETTINGS_TABS,
  defaultTab,
  children,
}) => {
  // Tracks which tab is currently selected inside the modal
  const [activeTab, setActiveTab] = useState(defaultTab || (tabs && tabs[0].id) || '');

  // Hide modal completely when closed
  if (!isOpen) return null;

  // Finds the matching tab entry and its component from the registry
  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];
  const ActiveComponent = currentTab ? currentTab.component : null;

    // Teleport modal to the end of .mosaic-workspace (or body) so it always sits above ANY panel
  const portalTarget = document.querySelector('.mosaic-workspace') || document.body;

  // Full-area backdrop covering only the workspace body; clicking outside closes the modal
  return createPortal(
    <div className="settings-overlay" onClick={onClose}>
      {/* Two-column modal container */}
      <div
        id="config-modal-view"
        className="settings-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left sidebar navigation dynamically generated from the tabs array */}
        <nav className="settings-sidebar-nav">
          <div className="settings-sidebar-title">{title}</div>

          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              disabled={tab.disabled}
              className={`tab-btn ${currentTab?.id === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon && <span>{tab.icon}</span>}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* Right content viewport rendering custom children or the active tab component */}
        <div className="settings-viewport">
          <div>
            {children || (ActiveComponent && React.createElement(ActiveComponent))}
          </div>

          {/* Footer close button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
            <button type="button" className="theme-btn" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalTarget
  );
};

export default SettingsOverlay;
