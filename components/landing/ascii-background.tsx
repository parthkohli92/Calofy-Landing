export function GradientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      {/* Soft warm wash at the top */}
      <div className="absolute -top-[200px] left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-brand-100/40 blur-[120px]" />
    </div>
  );
}
