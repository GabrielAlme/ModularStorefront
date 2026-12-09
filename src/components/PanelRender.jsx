import { PANELS } from "../panels/registry";
import { DEFAULT_PAGE_HEIGHT, pageHeightToCss } from "./children/pageHeight/pageHeight";

const PanelRender = ({ node, panels, panelData }) => {
    if (typeof node !== "object") {//checks if the passed object is a split or a componenet
        const entry = PANELS[panels[node]?.type];
        if (!entry) return null;
        const Component = entry.component;
        console.log("leaf", node, panels?.[node], entry);
        return (
            <div className="site-panel">
                <Component data={panelData?.[node]}/>
            </div>
        );
    }

    const isRow = node.direction === "row";
    return ( //incoming css needs to be inline or it becomes significantly harder to understand
        <div style={{ display: "flex", flexDirection: isRow ? "row" : "column", width: "100%", height: "100%"}}>
            {node.children.map((child, i) => ( //maps the children
                <div key={i} style={{ position: "relative", flex: `0 0 ${node.splitPercentages?.[i] ?? 100 / node.children.length}%`, minWidth: 0, minHeight: 0, overflow: "hidden" }}>
                    <PanelRender node={child} panels={panels} panelData={panelData}/> {/* passes the child down the chain */}
                </div>
            ))}
        </div>      
    );
}

export default PanelRender
