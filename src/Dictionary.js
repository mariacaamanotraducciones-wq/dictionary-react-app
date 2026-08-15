import { useState } from "react";
import axios from "axios";
import Results from "./Results";
import "./Dictionary.css";
export default function Dictionary() {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState(null);
  function handleResponse(response) {
    setResults(response.data);
  }

  function search(event) {
    event.preventDefault();
    let key = "03e34f234b90fab95bd92od60988t445";
    let url = `https://api.shecodes.io/dictionary/v1/define?word=${keyword}&key=${key}`;
    axios.get(url).then(handleResponse);
  }
  function handleKeywordChange(event) {
    setKeyword(event.target.value);
  }
  return (
    <div className="Dictionary text-center">
      <form onSubmit={search} className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="input-group">
            <input
              type="search"
              className="form-control"
              placeholder="Search for a word..."
              onChange={handleKeywordChange}
            />
            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </div>
        </div>
      </form>
      <Results results={results} />
    </div>
  );
}
