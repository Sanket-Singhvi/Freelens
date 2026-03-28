export function CameraHoverOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-sky-200/30 via-transparent to-sky-300/20" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,.55)_45%,transparent_70%)] bg-[length:220%_220%] animate-[shimmer_1.6s_ease]" />
      <div className="absolute right-3 top-3 rounded-full border border-sky-300/70 bg-white/85 p-2 text-sky-700 shadow-sm">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-5 w-5"
        >
          <path d="M4 8.5a2 2 0 0 1 2-2h2l1.2-2h5.6l1.2 2h2a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8.5Z" />
          <circle cx="12" cy="13" r="3.4" />
        </svg>
      </div>
    </div>
  );
}
