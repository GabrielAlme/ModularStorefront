import { Mosaic, MosaicWindow, RemoveButton } from 'react-mosaic-component';
import { PANELS } from '../panels/registry';
import { useAuth } from '../authorization.jsx';
import { PanelLockButton, usePanelLocks } from './LockPanels';
import 'react-mosaic-component/react-mosaic-component.css';
import '../styles/mosaic-panels.css';

const MosaicWorkspace = ({ panels, panelData, panelErrors, onPanelDataChange, layout, onChange }) => {
  // Tie locked panels to the currently logged-in user
  const { user } = useAuth();
  const { isPanelLocked, togglePanelLock } = usePanelLocks(user);

  return (
    <div style={{ height: "100%" }}>
      <Mosaic
        className="mosaic-theme"
        value={layout}
        onChange={onChange}
        zeroStateView={<h1>Add a panel from the panel search menu</h1>}
        resize={{ minimumPaneSizePercentage: 1 }}
        renderTile={(id, path) => {
          // Moves through the tree and creates a mosaic window for each leaf it hits
          const { title, component: Component } = PANELS[panels[id].type];
          const locked = isPanelLocked(id);

          // Expanded MosaicWindow props to add the top-left lock toggle and disable dragging/closing when locked
          return (
            <MosaicWindow
              path={path}
              draggable={!locked}
              className={locked ? 'panel-locked' : ''}
              title={
                <span className="panel-title-group">
                  <PanelLockButton
                    isLocked={locked}
                    onToggle={() => togglePanelLock(id)}
                  />
                  <span>{title}</span>
                </span>
              }
              toolbarControls={locked ? [] : [<RemoveButton key="remove" />]}
            >
              <Component data={panelData[id]} error={panelErrors[id]} onChange={(data) => onPanelDataChange(id, data) } editable/>
            </MosaicWindow>
          );
        }}
      />
    </div>
  );
};

export default MosaicWorkspace;


