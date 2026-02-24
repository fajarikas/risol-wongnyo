export default function BackgroundBlobs() {
  return (
    <>
      <div className="pointer-events-none absolute -top-40 right-[-120px] h-[520px] w-[520px] rounded-full bg-[var(--red-500)] opacity-20 blur-3xl" />
      <div className="pointer-events-none absolute left-[-120px] top-40 h-[360px] w-[360px] rounded-full bg-[var(--orange-400)] opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-160px] right-20 h-[420px] w-[420px] rounded-full bg-[var(--red-700)] opacity-20 blur-3xl" />
    </>
  );
}
