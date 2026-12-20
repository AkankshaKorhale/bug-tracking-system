export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="alert alert-error" role="alert">
      <span>{message}</span>
      {onRetry && (
        <button className="btn btn-small btn-outline" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
