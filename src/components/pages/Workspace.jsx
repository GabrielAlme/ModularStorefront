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
  const {token, logout} = useAuth();
  const navigate = useNavigate();
  const nextId = useRef(1);
  const [isOpen, setIsOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [error, setError] = useState("");
  


// functions and use states related to loading the workspace panels
async function loadWorkspace(userId) {
    const res = await fetch(`/api/layouts/${userId}`);
    if (!res.ok) return { panels: {}, nextId: 1, layout: null };
    const data = await res.json();
    const saved = data.layout ?? {};
    return { panels: saved.panels ?? {}, nextId: saved.nextId ?? 1, layout: saved.layout ?? null} //checks local storage for the stored layout of panels, if there is no layout stored it upates it to the values on the right
  };

  const updatePanelData = (id, data) => {
    setPanelData(prev => ({ ...prev, [id]: data }));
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
    }).catch(console.error);
  };

//Function for renaming the currently loaded store
async function changeName(name) {
  const trimmed = name.trim();
  if (!trimmed) {
    setError("Name can't be empty");
    return;
  }
  try {
    const response = await fetch(`/api/stores/me/name`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ slug:trimmed }),
    });
    const data = await response.json();

    if (!response.ok) {
      setError(data.error);
      return;
    }
    setError("")
    setIsOpen(false)
    alert("Successfully renamed store!");
  } catch (error) {
    console.error("changeName failed: ", error)
    setError("Could not reach server");
  }
}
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

  useEffect(() => {
    if (!loaded) return;
    const timer = setTimeout(() => saveWorkspace({ layout, panels, nextId: nextId.current }), 500);
    return () => clearTimeout(timer);
  }, [layout, panels, loaded]);

//functions for handling when panels are added and updating the layout
  const addPanel = (type) => {
    const id = nextId.current++; //sets id to the current value of nextId THEN increments the value of nextId
    setPanels(prev => ({...prev, [id] : { type } })); //now creates and object with a keyed id array and a cooresponding type for each key
    setLayout(prev => prev ? {type: "split", direction: "column", children: [id, prev]} : id); //places the new panel on top of the others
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
        <SearchBar registry={PANELS} onSelect={addPanel} button={favoriteButton}/>
        <Button onClick={() => setShowPreview(true)} className="nav_btn">Preview Site</Button>
        <Button onClick={() => saveWorkspace({ layout, panels, nextId: nextId.current })} className='nav_btn'>Save Project</Button>
        <Button onClick={() => setIsOpen(true)} className='nav_btn'>Rename</Button>

        <Modal isOpen={isOpen} onClose={() =>setIsOpen(false)}>
          <h2>Rename your project:</h2>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
          />
          <div>
            <Button onClick={() => changeName(newName)} className='nav_btn'>Save</Button>
            <Button onClick={() => setIsOpen(false)} className='nav_btn'>Cancel</Button>
          </div>
          {error && <p style={{ color: "red" }}>{error}</p>}
        </Modal>
      </div>
      <div className="mosaic-workspace" style={{ overflowY: "auto" }}>
        <div style={{ height: pageHeightToCss(pageHeight) }}>
          <MosaicWorkspace panels={panels} panelData={panelData} onPanelDataChange={updatePanelData} layout={layout} onChange={handleLayoutChange}/> {/* when a new panel is added/removed to/from panels object it passes the fucntion handleLayoutChange*/}
        </div>
      </div>


    {/* Section to put modals */}
    <Modal isOpen={showPreview} onClose={() => setShowPreview(false)} closeOnClickOut={false}>
      <SitePreview layout={layout} panels={panels} panelData={panelData} pageHeight={pageHeight} onClose={() => setShowPreview(true)}/>
    </Modal>
    </div>
  )
}



export default Workspace
