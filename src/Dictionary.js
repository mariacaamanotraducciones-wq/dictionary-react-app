import { useState } from "react";
import axios from "axios";
import Results from "./Results";
import Photos from "./Photos";
import "./Dictionary.css";

export default function Dictionary(props) {
  const [keyword, setKeyword] = useState(props.defaultKeyword || "sunset");
  const [results, setResults] = useState(null);
  const [photos, setPhotos] = useState(null);
  const [loaded, setLoaded] = useState(false);

  function handleDictionaryResponse(response) {
    setResults(response.data);
  }

  function handleImagesResponse(response) {
    setPhotos(response.data.photos);
  }

  function search() {
    let key = "03e34f234b90fab95bd92od60988t445";

    // Dictionary API Call
    let dictionaryApiUrl = `https://api.shecodes.io/dictionary/v1/define?word=${keyword}&key=${key}`;
    axios.get(dictionaryApiUrl).then(handleDictionaryResponse);

    // Images API Call
    let imagesApiUrl = `https://api.shecodes.io/images/v1/search?query=${keyword}&key=${key}`;
    axios.get(imagesApiUrl).then(handleImagesResponse);
  }

  function handleSubmit(event) {
    event.preventDefault();
    search();
  }

  function handleKeywordChange(event) {
    setKeyword(event.target.value);
  }

  function load() {
    setLoaded(true);
    search();
  }

  if (loaded) {
    return (
      <div className="Dictionary text-center">
        <form onSubmit={handleSubmit} className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="input-group">
              <input
                type="search"
                className="form-control"
                placeholder="Search for a word..."
                defaultValue={props.defaultKeyword || "sunset"}
                onChange={handleKeywordChange}
              />
              <button type="submit" className="btn btn-primary">
                Search
              </button>
            </div>
            <div className="hint text-muted small mt-2 text-start">
              i.e. Paris, wine, coding, plant...
            </div>
          </div>
        </form>
        <Results results={results} />
        <Photos photos={photos} word={keyword} />
      </div>
    );
  } else {
    load();
    return "Loading...";
  }
}
