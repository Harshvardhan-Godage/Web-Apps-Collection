export default function Filter({ setSearch }) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Search exercise..."
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}