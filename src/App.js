import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import headerImage from "./header-image.jpg";
import Dictionary from "./Dictionary";

function App() {
  return (
    <div className="App">
      <div className="container">
        <header className="App-header text-center my-3">
          <img
            src={headerImage}
            className="img-fluid header-logo mb-2"
            alt="Words matter - dictionary banner"
          />
          <h1 className="fs-3 fw-bold text-dark">Dictionary</h1>
        </header>
        <main>
          <Dictionary />
        </main>
        <footer className="App-footer text-center">
          <small>
            Coded by Maria Caamano, open-sourced in{" "}
            <a
              href="https://github.com/mariacaamanotraducciones-wq/dictionary-react-app"
              target="_blank"
              rel="noreferrer"
            >
              Git Hub
            </a>{" "}
            and hosted on{" "}
            <a
              href="https://dictionary-react-app-ecru.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              {" "}
              Vercel
            </a>
          </small>
        </footer>
      </div>
    </div>
  );
}
export default App;
