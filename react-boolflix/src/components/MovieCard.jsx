import Flag from "./Flag";

export default function MovieCard({
    title,
    originalTitle,
    language,
    vote,
    poster,
    overview
}) {
    const stars = Math.ceil(vote / 2);

    return (
        <div className="card-container">
            {poster && <img src={poster} alt={title} width="100%" />}

            <h3>{title}</h3>
            <p><strong>Titolo originale:</strong> {originalTitle}</p>

            <p>
                <strong>Lingua:</strong> <Flag language={language} />
            </p>

            <p>
                {[...Array(5)].map((_, i) =>
                    i < stars ? "⭐" : "☆"
                )}
            </p>

            <p>{overview}</p>
        </div>
    );
}
