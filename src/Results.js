import { useState } from "react";
export default function Results(props) {
  const [showAll, setShowAll] = useState(false);

  if (!props.results) {
    return null;
  }

  const displayedMeanings = showAll
    ? props.results.meanings
    : props.results.meanings.slice(0, 3);

  return (
    <div className="Results mt-4">
      <h2>{props.results.word}</h2>
      <p className="text-muted fs-5">{props.results.phonetic}</p>

      {displayedMeanings.map((meaning, index) => (
        <div
          key={index}
          className="meaning-card card my-3 p-3 shadow-sm text-start"
        >
          <em className="text-primary fw-bold">{meaning.partOfSpeech}</em>

          <p className="mb-1 mt-2">
            <strong>Definition:</strong> {meaning.definition}
          </p>

          {meaning.example && (
            <p className="text-secondary small fst-italic mb-1">
              <strong>Example:</strong> "{meaning.example}"
            </p>
          )}

          {meaning.synonyms && meaning.synonyms.length > 0 && (
            <p className="mb-0 small text-muted">
              <strong>Synonyms: </strong>
              {meaning.synonyms.join(", ")}
            </p>
          )}
        </div>
      ))}

      {props.results.meanings.length > 3 && (
        <button
          className="btn btn-outline-secondary btn-sm mt-2 mb-4"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll
            ? "Show Less"
            : `Show ${props.results.meanings.length - 3} More Definitions`}
        </button>
      )}
    </div>
  );
}
