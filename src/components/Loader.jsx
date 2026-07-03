const Loader = () => {
  return (
    <div className="overflow-hidden rounded border border-line bg-surface">
      <div className="space-y-3 p-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-10 animate-pulse rounded bg-line/50"
            style={{ animationDelay: `${i * 60}ms` }}
          />
        ))}
      </div>
    </div>
  );
};

export default Loader;
