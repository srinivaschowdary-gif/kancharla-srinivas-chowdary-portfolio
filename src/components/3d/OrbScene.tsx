
export default function OrbScene() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-visible">

      {/* Background purple glow */}
      <div className="absolute h-[280px] w-[280px] rounded-full bg-purple-600/30 blur-[90px] sm:h-[380px] sm:w-[380px]" />

      {/* Rotating outer ring */}
      <div className="absolute h-[290px] w-[290px] animate-[spin_18s_linear_infinite] rounded-full border border-purple-400/30 sm:h-[390px] sm:w-[390px]" />

      {/* Second rotating ring */}
      <div className="absolute h-[320px] w-[320px] animate-[spin_25s_linear_infinite_reverse] rounded-full border border-dashed border-violet-400/30 sm:h-[420px] sm:w-[420px]" />

      {/* Decorative glowing dots */}
      <div className="absolute left-[15%] top-[20%] h-3 w-3 animate-pulse rounded-full bg-purple-400 shadow-[0_0_20px_#c084fc]" />
      <div className="absolute bottom-[18%] right-[15%] h-2 w-2 animate-pulse rounded-full bg-violet-300 shadow-[0_0_20px_#a78bfa]" />

      {/* Profile image */}
      <div className="group relative z-10 h-[250px] w-[250px] animate-[float_5s_ease-in-out_infinite] sm:h-[320px] sm:w-[320px]">

        {/* Glowing border */}
        <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-purple-400 via-violet-600 to-fuchsia-400 opacity-80 blur-md transition duration-500 group-hover:opacity-100" />

        {/* Image container */}
        <div className="relative h-full w-full overflow-hidden rounded-full border-[3px] border-purple-300/70 bg-[#17102b] shadow-[0_0_50px_rgba(139,92,246,0.35)]">

          <img
            src="/public/profile.jpeg"
            alt="KANCHARLA SRINIVAS CHOWDARY"
            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
          />

          {/* Subtle image overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-purple-950/20 via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
}
