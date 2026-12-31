interface LogoProps {
  dark?: boolean;
  size?: "sm" | "md";
}

export function Logo({ dark = false, size = "md" }: LogoProps) {
  const textClass = size === "sm" ? "text-base" : "text-lg sm:text-[19px]";
  return (
    <span className={`font-display inline-flex items-center gap-1 font-black uppercase tracking-[-0.02em] select-none ${textClass}`}>
      <span className={dark ? "text-white" : "text-[#1c1c1b]"}>PRECIOUS</span>
      <span className="text-[#e50914]">TECH</span>
      <span className="relative inline-flex items-center">
        <span className={dark ? "text-white" : "text-[#1c1c1b]"}>ACADEMY</span>
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-3 w-2.5 -skew-x-12 bg-[#e50914] rounded-[2px]"
        />
      </span>
    </span>
  );
}
