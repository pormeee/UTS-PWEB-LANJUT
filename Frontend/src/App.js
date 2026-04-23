import React, { useEffect, useState } from "react";
import API from "./api";
import RecipeForm from "./components/RecipeForm";
import RecipeCard from "./components/RecipeCard";
import "./styles.css";
import Pagination from "./components/Pagination";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [kategori, setKategori] = useState("");
  const [kesulitan, setKesulitan] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = recipes.filter((r) =>
  (kategori ? r.kategori === kategori : true) &&
  (kesulitan ? r.kesulitan === kesulitan : true) &&
  r.nama.toLowerCase().includes(search.toLowerCase())
  );

  const [page, setPage] = useState(1);
  const perPage = 3;

  const fetchData = async () => {
  try {
    const res = await API.get("/resep");

    console.log("API:", res.data); 

    setRecipes(Array.isArray(res.data) ? res.data : []);
    
  } catch (err) {
    console.error("Error fetch:", err);
    setRecipes([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);


  const start = (page - 1) * perPage;
  const paginated = filtered.slice(start, start + perPage);

  return (
    <div className="container" style={{ padding: "20px" }}>
      <h1 className="title">🍳 RESEPIN</h1>

    <div style={{ marginBottom: "10px" }}>
      <select onChange={(e) => setKategori(e.target.value)}>
        <option value="">Semua Kategori</option>
        <option value="Makanan">Makanan</option>
        <option value="Minuman">Minuman</option>
      </select>

      <select onChange={(e) => setKesulitan(e.target.value)}>
        <option value="">Semua Kesulitan</option>
        <option value="Mudah">Mudah</option>
        <option value="Sedang">Sedang</option>
        <option value="Sulit">Sulit</option>
      </select>


      <button onClick={() => setShowModal(true)}>
        + Tambah Resep
      </button>
      </div>

    <div className="toolbar">
      <input 
        placeholder="🔍 Cari resep..." 
        onChange={(e) => setSearch(e.target.value)} 
      />

      <select onChange={(e) => setKategori(e.target.value)}>
        <option value="">Semua Kategori</option>
        <option value="Makanan">Makanan</option>
        <option value="Minuman">Minuman</option>
        <option value="Dessert">Dessert</option>
      </select>

      <select onChange={(e) => setKesulitan(e.target.value)}>
        <option value="">Semua Kesulitan</option>
        <option value="Mudah">Mudah</option>
        <option value="Sedang">Sedang</option>
        <option value="Sulit">Sulit</option>
      </select>

    </div>
  
      {paginated.length === 0 ? (
        <p>Belum ada data 😅</p>
      ) : (
        paginated.map((r) => (
          <RecipeCard key={r.id} recipe={r} refresh={fetchData} />
        ))
      )}

      <Pagination 
        page={page}
        setPage={setPage}
        total={filtered.length}
        perPage={perPage}
      />

      {showModal && (
        <RecipeForm
          close={() => setShowModal(false)}
          refresh={fetchData}
        />
      )}
    </div>
  );
}

export default App;