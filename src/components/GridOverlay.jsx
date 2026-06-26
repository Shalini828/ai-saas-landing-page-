function GridOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <div className="max-w-7xl mx-auto h-full grid grid-cols-4">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="border-r border-white/10 h-full"
          />
        ))}
      </div>
    </div>
  );
}

export default GridOverlay;