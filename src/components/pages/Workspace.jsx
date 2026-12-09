import { useState, useRef, useEffect, useMemo } from 'react';
import { getLeaves } from 'react-mosaic-component';
import { PANELS } from '../../panels/registry';
import MosaicWorkspace from '../MosaicWorkspace';
import Dropdown from '../Dropdown';
import DropdownList from '../children/DropdownList';
import SearchBar from '../SearchBar';
import Sidebar from '../Sidebar';
import Button from '../Button';
import PageHeight from '../children/pageHeight/PageHeightSetting';
import SitePreview from '../children/SitePreview';
import SiteRename from '../SiteRename';
import Modal from '../Modal';

import { DEFAULT_PAGE_HEIGHT, pageHeightToCss } from '../children/pageHeight/pageHeight'
import { useAuth } from "../../authorization";
import { useNavigate } from "react-router-dom";

const Workspace = () => {
  const [favorites, setFavorites] = useState([]);
  const [favoritesLoaded, setFavoritesLoaded] = useState(false)
  const [panels, setPanels] = useState({});
  const [panelData, setPanelData] = useState({});
  const [layout, setLayout] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [pageHeight, setPageHeight] = useState(DEFAULT_PAGE_HEIGHT);
  const [naming, setNaming] = useState(false);
  const [panelErrors, setPanelErrors] = useState({});
  const {token, logout} = useAuth();
  const navigate = useNavigate();
  const nextId = useRef(1);
  const NEW_PANEL_SHARE = 20;


// functions and use states related to loading the workspace panels
  const updatePanelData = (id, data) => {
    setPanelData(prev => ({ ...prev, [id]: data }));
    setPanelErrors(prev => {
      const { [id]: removed, ...rest } = prev;
      return rest;
    });
  };
  
  useEffect (() => {
        fetch("/api/stores/me", {
          headers: { Authorization: `Bearer ${token}` },
        }).then((res) => {
          if (res.status === 401) {
            //logout();
            navigate("/SignIn");
            return null;
          }
          if (res.status === 404) {
            navigate("/Projects");
            return null;
          }
          if (!res.ok) throw new Error(`Store request failed ${res.status}`);
          return res.json();
        }).then((store) => {
          const saved = store?.layout ?? {};
          setLayout(saved.layout ?? null);
          setPanels(saved.panels ?? {});
          setPanelData(store.panelData ?? {});
          setPageHeight(store.height ?? DEFAULT_PAGE_HEIGHT);
          nextId.current = saved.nextId ?? 1;
          setLoaded(true);
        }).catch(console.error);
  }, [token]);

  const saveWorkspace = () => {
    const panelRows = Object.fromEntries(
      Object.entries(panels).map(([id, { type }]) => [id, { type, data: panelData[id] ?? {} }])
    );

    fetch("/api/stores/me", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        layout: { layout, panels, nextId: nextId.current },
        panels: panelRows,
      }),
    })
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          if (data.panelIds) {
            setPanelErrors(Object.fromEntries(
              data.panelIds.map((id) => [id, "This contains language that isn't allowed"])
            ));
          }
          throw new Error(data.error ?? "Couldn't save your project. Try again.");
        }
        setPanelErrors({});
        alert("Project saved!");
      })
    .catch((err) => alert(err.message));
  };

  const saveHeight = (height) => {
    setPageHeight(height);
    fetch(`/api/stores/me/height`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ height }),
    }).catch(console.error);
  };

  const addBesideTop = (node, id) => {
    if (typeof node !== "object") {
      return { type: "split", direction: "row", children: [node, id], splitPercentages: [50, 50] };
    }

    if (node.direction === "column") {
      return { ...node, children: [addBesideTop(node.children[0], id), ...node.children.slice(1)] };
    }

    const n = node.children.length;
    const old = node.splitPercentages ?? node.children.map(() => 100 / n);
    const share = 100 / (n + 1);
    const scale = (100 - share) / 100;
    return {
      ...node,
      children: [...node.children, id],
      splitPercentages: [...old.map(p => p * scale), share],
    };
  };

  //functions for handling when panels are added and updating the layout
  const addPanel = (type) => {
    const id = nextId.current++;
    setPanels(prev => ({ ...prev, [id]: { type } }));
    setLayout(prev => prev == null ? id : addBesideTop(prev, id));
  };

  const handleLayoutChange = (newLayout) => {
    setLayout(newLayout);
    const leaves = newLayout ? getLeaves(newLayout) : [];
    const keepLeaves = (map) =>
      Object.fromEntries(Object.entries(map).filter(([id]) => leaves.includes(Number(id))));
    setPanels(prev => keepLeaves(prev));
    setPanelData(prev => keepLeaves(prev));
  };



//functions for loading, updating, and saving favorites

  useEffect(() => {
    fetch("/api/users/me/favorites", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        if (!res.ok) throw new Error(`Favorites request failed ${res.status}`);
          return res.json();
      })
      .then((saved) => {
        setFavorites(saved);
        setFavoritesLoaded(true);
      }).catch(console.error);
  }, [token]);

  useEffect(() => {
    if (!favoritesLoaded) return;
    const timer = setTimeout(() => {
    fetch("/api/users/me/favorites", {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ favorites }),
    }).catch(console.error);
    }, 300);
    return () => clearTimeout(timer);
  }, [favorites, favoritesLoaded, token]);

  function changeName(){

  }

  const favoritePanels = useMemo(
    () => Object.fromEntries(
      favorites.filter(key => PANELS[key]).map(key => [key, PANELS[key]])
    ), [favorites]);

    const toggleFavorite = (key) => {
      setFavorites(prev => prev.includes(key) ? prev.filter(k => k != key) : [...prev, key] );
    };

    const favoriteButton = (id) => {
      return(
        <button onClick={(e) => {e.stopPropagation(); toggleFavorite(id); }}>
          {favorites.includes(id) ? "★" : "☆" }
        </button>
      )
    };


  if (!loaded) return <div> loading... </div>; // runs while the workspace is loading from the database

  return (
    <div className="workspace">
      <Sidebar/>
      <div className="navbar">
        <Dropdown title="Favorites">
          <DropdownList registry={favoritePanels} onSelect={addPanel} emptyMessage="Add panels to favorites using the star in the search menu"/>
        </Dropdown>
        <SearchBar registry={PANELS} onSelect={addPanel} button={favoriteButton} searchPrompt={"Search panels..."}/>
        <Button onClick={() => setShowPreview(true)} className="nav_btn">Preview Site</Button>
        <Button onClick={saveWorkspace} className='nav_btn'>Save Project</Button>
        <Button onClick={() => setNaming(true)} className='nav_btn'>Rename</Button>
        <Dropdown title="Page Height">
          <PageHeight value={pageHeight} onChange={saveHeight} />
        </Dropdown>
        
      </div>
      <div className="mosaic-workspace" style={{ overflowY: "auto" }}>
        <div style={{ height: pageHeightToCss(pageHeight) }}>
          <MosaicWorkspace panels={panels} panelData={panelData} panelErrors={panelErrors} onPanelDataChange={updatePanelData} layout={layout} onChange={handleLayoutChange}/> {/* when a new panel is added/removed to/from panels object it passes the fucntion handleLayoutChange*/}
        </div>
      </div>


    {/* Section to put modals */}
    <Modal isOpen={showPreview} onClose={() => setShowPreview(false)} closeOnClickOut={false}>
      <SitePreview layout={layout} panels={panels} panelData={panelData} pageHeight={pageHeight} onClose={() => setShowPreview(true)}/>
    </Modal>
    {naming && <SiteRename onClose={() => setNaming(false)}/>}
    </div>
  )
}



export default Workspace
