import PanelRender from "../PanelRender";
import { DEFAULT_PAGE_HEIGHT, pageHeightToCss } from "./pageHeight/pageHeight";

const SitePreview = ({ layout, panels, panelData, pageHeight }) => (
  <div className="site-preview">
    <div className="site-preview-wrapper">
      {layout == null ? (
        <p>Add a panel to see a preview.</p>
      ) : (
        <div style={{ position: "relative", overflow: "hidden", height: pageHeightToCss(pageHeight ?? DEFAULT_PAGE_HEIGHT) }}>
          <div className="site-layout">
            <PanelRender node={layout} panels={panels} panelData={panelData} />
          </div>
        </div>
      )}
    </div>
  </div>
);

export default SitePreview;