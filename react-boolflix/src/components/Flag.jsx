export default function Flag({ language }) {
    const availableFlags = ["it", "en", "fr", "es", "de"];

    if (!availableFlags.includes(language)) {
        return <span>{language}</span>;
    }

    return (
        <img
            src={`https://flagcdn.com/w20/${language}.png`}
            alt={language}
        />
    );
}
