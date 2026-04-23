import API from "../api";

export default function RecipeCard({ recipe, refresh }) {

  const handleDelete = async () => {
    if (window.confirm("Yakin hapus resep?")) {
      await API.post(`/resep/delete?id=${recipe.id}`);
      refresh();
    }
  };

  return (
    <div className="card">
      <h3>{recipe.nama}</h3>
      <p>
        <span className="badge kategori">{recipe.kategori}</span>
        <span className={`badge ${recipe.kesulitan.toLowerCase()}`}>
        {recipe.kesulitan}
        </span>
        </p>

      <details>
        <summary>Lihat langkah</summary>
        <ul>
          {recipe.langkah?.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ul>
      </details>

      <br />
      <button className="delete-btn" onClick={handleDelete}>
        Hapus
      </button>
    </div>
  );
}