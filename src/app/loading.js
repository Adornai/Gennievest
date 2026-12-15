export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading GennieVest Properties"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ivory/95 backdrop-blur-md transition-colors duration-300"
    >
      {/* Ambient Emerald & Champagne Glow */}
      <div className="relative flex items-center justify-center">
        {/* Outer Rotating Champagne Gold Ring */}
        <div className="h-28 w-28 animate-spin rounded-full border-2 border-champagne/20 border-t-champagne border-r-emerald-brand [animation-duration:1.4s]" />

        {/* Inner Pulsing Halo */}
        <div className="absolute h-20 w-20 animate-ping rounded-full bg-champagne/15 [animation-duration:2s]" />

        {/* Center GennieVest Logo Emblem */}
        <div className="absolute flex h-18 w-18 items-center justify-center rounded-2xl border border-champagne/40 bg-emerald-950/90 p-2.5 shadow-emerald-tint">
          <img
            src="/images/logo.png"
            alt="GennieVest Properties"
            className="h-full w-full object-contain drop-shadow-[0_4px_12px_rgba(198,161,91,0.45)]"
          />
        </div>
      </div>

      {/* Brand Wordmark */}
      <div className="mt-6 text-center">
        <p className="text-base font-extrabold tracking-[0.24em] text-emerald-dark uppercase">
          GennieVest
        </p>
        <p className="mt-1 text-[11px] font-bold tracking-[0.26em] text-champagne-dark uppercase">
          Properties Company Limited
        </p>
      </div>

      {/* Subtle Shimmer Progress Bar */}
      <div className="mt-6 h-1 w-44 overflow-hidden rounded-full bg-ivory-dark">
        <div className="h-full w-1/2 animate-[shimmer_1.2s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-emerald-brand via-champagne to-emerald-brand" />
      </div>
    </div>
  );
}