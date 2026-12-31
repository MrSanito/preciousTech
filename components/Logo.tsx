interface LogoProps {
  dark?: boolean;
  size?: "sm" | "md";
}

export function Logo({ dark = false, size = "md" }: LogoProps) {
  const textClass = size === "sm" ? "text-lg" : "text-xl sm:text-[22px]";
  return (
    <span className={`inline-flex items-center gap-0.5 font-extrabold tracking-tight select-none ${textClass}`}>
      <span className={dark ? "text-white" : "text-[#0a0a0a]"}>PRECIOUS</span>
      <span className="relative inline-flex items-center text-[#0a0a0a]">
        <span className={dark ? "text-white" : "text-[#0a0a0a]"}>TECH</span>
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-3.5 w-3.5 -skew-x-12 bg-[#e50914] rounded-[2px]"
        />
      </span>
    </span>
  );
}
