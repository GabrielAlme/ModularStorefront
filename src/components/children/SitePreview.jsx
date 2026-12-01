import PanelRender from"../PanelRender";
import { pageHeightToCss } from "./pageHeight/pageHeight";

const SitePreview = ({ layout, panels, pageHeight }) => {
    return (
        <div className="site-preview-wrapper">
            <div className="site-preview">
                {layout == null ? (
                    <p>Add a window to see a preview</p>
                ) : (
                    <div style={{ height: pageHeightToCss(pageHeight) }}>
                        <PanelRender node={layout} panels={panels}/>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SitePreview;