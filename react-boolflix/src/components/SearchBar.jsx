export default function SearchBar({ query, setQuery, onSearch }) {
    return (
        <div className="search">
            <input
                type="text"
                placeholder="Cerca un film o una serie..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <button onClick={onSearch}>Cerca</button>
        </div>
    );
}
