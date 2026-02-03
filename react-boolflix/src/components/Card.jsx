export default function Card({ data }) {
    const title = data.title || data.name;
    const originalTitle = data.original_title || data.original_name;
    const language = data.original_language;
    const vote = Math.ceil(data.vote_average / 2);
    const imageUrl = data.poster_path
        ? `https://image.tmdb.org/t/p/w342${data.poster_path}`
        : "/placeholder.jpg";

    return (
        <div className="card">
            <li>
                <img src={imageUrl} alt={title} style={{ width: "150px" }} />
                <h3>{title}</h3>
                <p>Titolo originale: {originalTitle}</p>
                <p>Lingua: {language}</p>
                <p>Voto: {"★".repeat(vote)}</p>
            </li>
        </div>
    );
}
