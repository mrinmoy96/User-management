const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="rounded border border-rust/30 bg-rust-light px-6 py-10 text-center">
      <p className="font-display text-lg text-ink">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded bg-rust px-4 py-2 text-sm font-medium text-white hover:bg-rust/90"
      >
        Retry
      </button>
    </div>
  );
};

export default ErrorState;
