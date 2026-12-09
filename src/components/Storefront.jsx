import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PanelRender from "./PanelRender";
import { DEFAULT_PAGE_HEIGHT, pageHeightToCss } from "./children/pageHeight/pageHeight";



const Storefront = () => {
  const { slug } = useParams(); //grabs the slug and assigns it to a var
  const [store, setStore] = useState(undefined);

  useEffect(() => {
    fetch(`/api/stores/${slug}`).then((res) => { //takes the slug and fetches the store info from the database
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`Store request failed: ${res.status}`);
      return res.json();
    }).then(setStore).catch(() => setStore(null)); //sets store to null if there is an error
  }, [slug]);

  if (store === undefined) return <p> Loading... </p>;
  if (store === null) return (
    <div className="no-site-text">
      <p> This store doesn't exist. Want to create it?</p>
      <div className="no-site-link">
        <p> Create your own store for free at:&nbsp;</p>
        <a href="https://window-shop.gabedoeswebsites.dev/" target="_blank" rel="noopener noreferrer">window-shop.gabedoeswebsites.dev</a>
      </div>
    </div>
  );
  
  const site = store.layout;
  if (site.layout == null) return <p>This store is still being set up. Come back later.</p>;
  console.log("site", site);
  return (
    <div style= {{ position: "relative", overflow: "hidden", height: pageHeightToCss(store.height ?? DEFAULT_PAGE_HEIGHT) }}>
      <div className="site-layout">
        <PanelRender node={site.layout} panels={site.panels} panelData={store.panelData}/>
      </div>
    </div>
  );
}

export default Storefront
