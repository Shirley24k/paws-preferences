type SummaryProps = {
  likedCats: string[];
  onRestart: () => void;
};

export const Summary = ({ likedCats, onRestart }: SummaryProps) => {
  return (
    <div className="page-shell">
      <section className="summary-card">
        <h2 className="summary-title">Summary</h2>
        <p className="summary-text">You liked {likedCats.length} cats!</p>
        <div className="summary-grid">
          {likedCats.map((cat, index) => (
            <img
              key={index}
              src={`https://cataas.com/cat/${cat}?type=square`}
              alt="liked cat"
              className="summary-image"
            />
          ))}
        </div>
        <button className="restart-btn" onClick={onRestart}>
          Restart
        </button>
      </section>
    </div>
  );
};
