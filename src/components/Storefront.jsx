import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PanelRender from "./PanelRender";
import { DEFAULT_PAGE_HEIGHT, pageHeightToCss } from "./children/pageHeight/pageHeight";

// Default status messages passed into Storefront via props instead of hardcoding text in JSX
const DEFAULT_MESSAGES = {
  loading: "Loading...",
  notFound: "This store doesn't exist.",
  emptyLayout: "This store is still being set up. Come back later.",
};

// Accepts apiBasePath and messages as props so endpoint paths and text are customizable
const Storefront = ({
  apiBasePath = "/api/stores",
  messages = DEFAULT_MESSAGES,
}) => {
  const { slug } = useParams(); // Grabs the store slug from the URL
  const [store, setStore] = useState(undefined); // undefined = loading, null = not found/error

  // Fetches store data whenever the slug or API base path changes
  useEffect(() => {
    fetch(`${apiBasePath}/${slug}`)
      .then((res) => {
        if (res.status === 404) return null;
        if (!res.ok) throw new Error(`Store request failed: ${res.status}`);
        return res.json();
      })
      .then(setStore)
      .catch(() => setStore(null));
  }, [apiBasePath, slug]);

  // Renders loading or missing-store states from the messages prop
  if (store === undefined) return <p>{messages.loading}</p>;
  if (store === null) return <p>{messages.notFound}</p>;

  // Safely checks for both a valid layout tree and at least one panel (prevents null crash on new stores)
  const site = store.layout;
  const hasLayout = Boolean(
    site?.layout && site?.panels && Object.keys(site.panels).length > 0
  );

  // Shows the setup message instead of a blank page when a store has no saved layout yet
  if (!hasLayout) {
    return <p>{messages.emptyLayout}</p>;
  }

  // Converts the store's height setting into a CSS value for the storefront wrapper
  const storefrontHeight = pageHeightToCss(store.height ?? DEFAULT_PAGE_HEIGHT);

  return (
    // Uses a CSS class and custom property instead of hardcoding inline height styles
    <div
      className="storefront-container"
      style={{ "--storefront-height": storefrontHeight }}
    >
      <PanelRender
        node={site.layout}
        panels={site.panels}
        panelData={store.panelData}
      />
    </div>
  );
};

export default Storefront;
