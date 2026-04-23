import { useState } from "react";
import API from "../api";

export default function RecipeForm({ close, refresh }) {
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("Makanan");
  const [kesulitan, setKesulitan] = useState("Mudah");

  const [bahan, setBahan] = useState([""]);
  const [langkah, setLangkah] = useState([""]);

  const addField = (setter, arr) => {
    setter([...arr, ""]);
  };

const handleSubmit = async () => {
  if (!nama) {
    alert("Nama wajib!");
    return;
  }

  if (bahan.length < 1 || langkah.length < 1) {
    alert("Minimal 1 bahan & langkah!");
    return;
  }

  if (window.confirm("Yakin tambah resep?")) {
    await API.post("/resep", {
      nama,
      kategori,
      kesulitan,
      bahan,
      langkah
    });

    refresh(); 
    close();
  }
};

  return (
    <div className="modal">
      <h2>Tambah Resep</h2>

    <input 
        className="input-nama"
        placeholder="Nama resep"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
    />

      <br />

      <button onClick={() => addField(setBahan, bahan)}>+ Bahan</button>
      {bahan.map((b, i) => (
        <input key={i} onChange={(e) => {
          const newB = [...bahan];
          newB[i] = e.target.value;
          setBahan(newB);
        }} />
      ))}

      <br />

      <button onClick={() => addField(setLangkah, langkah)}>+ Langkah</button>
      {langkah.map((l, i) => (
        <input key={i} onChange={(e) => {
          const newL = [...langkah];
          newL[i] = e.target.value;
          setLangkah(newL);
        }} />
      ))}

      <br /><br />

      <br />

    <label>Kategori:</label>
    <select value={kategori} onChange={(e) => setKategori(e.target.value)}>
        <option value="Makanan">Makanan</option>
        <option value="Minuman">Minuman</option>
        <option value="Dessert">Dessert</option>
    </select>

    <br /><br />

    <label>Tingkat Kesulitan:</label>
    <select value={kesulitan} onChange={(e) => setKesulitan(e.target.value)}>
        <option value="Mudah">Mudah</option>
        <option value="Sedang">Sedang</option>
        <option value="Sulit">Sulit</option>
    </select>

    <div className="button-group">
        <button onClick={handleSubmit}>Submit</button>
        <button onClick={close}>Close</button>
    </div>
    </div>

  );
}