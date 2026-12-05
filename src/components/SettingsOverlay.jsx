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
export const CustomBackgroundContent = ({
  themes = Object.values(BACKGROUND_THEMES),
  defaultColor = '#F2EBDD',
}) => {
  const [customBgColor, setCustomBgColor] = useState(defaultColor);
  const [customImageUrl, setCustomImageUrl] = useState('');

  const handleCustomColorChange = (e) => {
    const newHexValue = e.target.value;
    setCustomBgColor(newHexValue);
    applyCustomColor(newHexValue);
  };

  const handleCustomImageSubmit = (e) => {
    e.preventDefault();
    if (!customImageUrl.trim()) return;
    applyCustomImage(customImageUrl.trim());
  };

  return (
    <div>
      <h3 className="settings-viewport-header">Custom Background</h3>

      {/* Built-in theme preset buttons passed via themes prop */}
      <div className="setting-group-card">
        <span className="setting-title">Basic Themes</span>
        <p className="setting-description setting-description-spaced">
          Select a built-in palette theme for your workspace.
        </p>
        <div className="setting-theme-grid">
          {themes.map((theme) => (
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
          <p className="setting-description setting-description-spaced">
            Paste a direct HTTPS link to an image to set as your backdrop.
          </p>
          <div className="setting-inline-row">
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
export const AddTemplateContent = ({ presets = PRESET_WALLPAPERS }) => {
  return (
    <div>
      <h3 className="settings-viewport-header">Add Template</h3>

      {/* Grid of clickable preset wallpaper cards passed via presets prop */}
      <div className="setting-group-card">
        <span className="setting-title">Canvas Controls</span>
        <p className="setting-description">
          Load an instantly ready production layout template below:
        </p>

        <div className="bg-wallpaper-grid">
          {presets.map((preset) => (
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
export const RequestPanelContent = ({ onSubmitRequest }) => {
  const [panelTitle, setPanelTitle] = useState('');
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  const handleRequestPanel = (e) => {
    e.preventDefault();
    const trimmed = panelTitle.trim();
    if (!trimmed) {
      setStatusMessage({ type: 'error', text: 'Please provide a panel title.' });
      return;
    }
    if (onSubmitRequest) onSubmitRequest(trimmed);
    setStatusMessage({
      type: 'success',
      text: `Success: Panel request for "${trimmed}" sent to administration database review.`,
    });
    setPanelTitle('');
  };

  return (
    <div>
      <h3 className="settings-viewport-header">Request New Panel</h3>

      <div className="setting-group-card">
        <form onSubmit={handleRequestPanel}>
          <label className="setting-title" htmlFor="panel-title-input">
            Propose Custom Production Panel
          </label>
          <p className="setting-description setting-description-spaced">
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

          <div className="setting-submit-row">
            <button type="submit" className="theme-btn">
              Transmit Review Request
            </button>

            {statusMessage.text && (
              <span
                className={`setting-status-msg ${
                  statusMessage.type === 'error' ? 'error' : ''
                }`}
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

// Global modal shell that receives tabs, activeTab, onSelectTab, and children via props
const SettingsOverlay = ({
  isOpen,
  onClose,
  title = 'Settings',
  tabs = [],
  activeTab,
  onSelectTab,
  portalSelector = '.mosaic-workspace',
  children,
}) => {
  if (!isOpen) return null;

  const portalTarget = document.querySelector(portalSelector) || document.body;

  return createPortal(
    <div className="settings-overlay" onClick={onClose}>
      <div
        id="config-modal-view"
        className="settings-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left sidebar navigation rendered from passed tabs prop */}
        <nav className="settings-sidebar-nav">
          <div className="settings-sidebar-title">{title}</div>

          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              disabled={tab.disabled}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onSelectTab?.(tab.id)}
            >
              {tab.icon && <span>{tab.icon}</span>}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* Right content viewport rendering passed children */}
        <div className="settings-viewport">
          <div>{children}</div>

          <div className="settings-footer">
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
