export function AmbientBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none -z-[1] overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute rounded-full blur-[90px] opacity-[0.42] dark:opacity-[0.14] w-[440px] h-[440px] bg-[var(--accent-primary)] -top-[120px] -right-[80px]" />
      <div className="absolute rounded-full blur-[90px] opacity-[0.42] dark:opacity-[0.14] w-[380px] h-[380px] bg-[var(--accent-secondary)] top-[42%] -left-[140px]" />
      <div className="absolute rounded-full blur-[90px] opacity-[0.42] dark:opacity-[0.14] w-[360px] h-[360px] bg-[var(--accent-highlight)] -bottom-[100px] right-[12%]" />
    </div>
  );
}
