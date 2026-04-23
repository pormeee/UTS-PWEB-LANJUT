export default function Filter({ setFilter }) {
  return (
    <select onChange={(e) => setFilter(e.target.value)}>
      <option value="">Semua</option>
      <option value="Makanan">Makanan</option>
      <option value="Minuman">Minuman</option>
    </select>
  );
}