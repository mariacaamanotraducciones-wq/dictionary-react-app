import { useState } from "react";
import axios from "axios";
import Results from "./Results";
import "./Dictionary.css";
export default function Dictionary(props) {
  const [keyword, setKeyword] = useState(props.defaultKeyword || "sunset");
  const [results, setResults] = useState(null);
  const [loaded, setLoaded] = useState(false);

  function handleResponse(response) {
    setResults(response.data);
  }

  function search() {
    let key = "03e34f234b90fab95bd92od60988t445";
    let url = `https://api.shecodes.io/dictionary/v1/define?word=${keyword}&key=${key}`;
    axios.get(url).then(handleResponse);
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
              i.e. Paris, book, cat, plant...
            </div>
          </div>
        </form>
        <Results results={results} />
      </div>
    );
  } else {
    load();
    return "Loading...";
  }
}
