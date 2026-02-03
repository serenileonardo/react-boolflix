import SearchBar from "./SearchBar.jsx";

export default function Header({ query, setQuery, onSearch }) {
    return (
        <header>
            <h1>BoolFlix</h1>
            <SearchBar
                query={query}
                setQuery={setQuery}
                onSearch={onSearch}
            />
        </header>
    );
}
