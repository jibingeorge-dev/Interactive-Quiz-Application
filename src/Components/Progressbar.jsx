import "./ProgressBar.css";

function ProgressBar({ current, total, answered }) {
  const pct = ((current + (answered ? 1 : 0)) / total) * 100;

  return (
    <div className="progress-bar">
      {/* width is inline because it's a calculated number — unavoidable */}
      <div className="progress-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

export default ProgressBar;
