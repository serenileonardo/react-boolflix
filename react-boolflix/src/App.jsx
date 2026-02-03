import { useState } from "react";
import Header from "./components/Header";
import Card from "./components/Card";


const API_KEY = "afd2696c1a6d85c631f4462ac4153685";
const BASE_URL = "https://api.themoviedb.org/3";

function App() {

  const [query, setQuery] = useState("");


  const [results, setResults] = useState([]);


  const search = async () => {
    if (query === "") return;


    const movieResponse = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&language=it-IT`
    );
    const movieData = await movieResponse.json();


    const tvResponse = await fetch(
      `${BASE_URL}/search/tv?api_key=${API_KEY}&query=${query}&language=it-IT`
    );
    const tvData = await tvResponse.json();


    setResults([
      ...movieData.results,
      ...tvData.results
    ]);
  };

  return (
    <>
      <Header
        query={query}
        setQuery={setQuery}
        onSearch={search}
      />

      <ul style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between" }}>
        {results.map(item => (
          <Card key={item.id} data={item} />
        ))}
      </ul>
    </>
  );
}

export default App;
