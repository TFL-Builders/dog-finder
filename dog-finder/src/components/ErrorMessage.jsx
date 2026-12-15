export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="py-12 text-center" role="alert">
      <p className="mb-3">Something went wrong: {message}</p>
      <button
        onClick={onRetry}
        className="cursor-pointer rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
      >
        Try again
      </button>
    </div>
  );
}