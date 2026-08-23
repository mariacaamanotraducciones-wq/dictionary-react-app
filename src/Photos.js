export default function Photos(props) {
  if (!props.photos || props.photos.length === 0) {
    return null;
  }

  return (
    <section className="Photos card my-3 p-3 shadow-sm text-start">
      <h3 className="fs-6 text-muted fw-bold mb-3">Photos of "{props.word}"</h3>
      <div className="row">
        {props.photos.slice(0, 6).map((photo, index) => (
          <div className="col-4 mb-3" key={index}>
            <a href={photo.url} target="_blank" rel="noreferrer">
              <img
                src={photo.src.landscape}
                className="img-fluid rounded shadow-sm"
                alt={photo.alt || props.word}
              />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
