interface LogoProps {
  dark?: boolean;
  size?: "sm" | "md";
}

export function Logo({ dark = false, size = "md" }: LogoProps) {
  const textClass = size === "sm" ? "text-lg" : "text-xl sm:text-[22px]";
  return (
    <span className={`font-display inline-flex items-center gap-0.5 font-black uppercase tracking-[-0.03em] select-none ${textClass}`}>
      <span className={dark ? "text-white" : "text-[#1c1c1b]"}>PRECIOUS</span>
      <span className="relative inline-flex items-center">
        <span className={dark ? "text-white" : "text-[#1c1c1b]"}>TECH</span>
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-3.5 w-3.5 -skew-x-12 bg-[#e50914] rounded-[2px]"
        />
      </span>
    </span>
  );
}
