function BrandLogo({ variant = "dark", size = "sm", className = "" }) {
  const isDarkBg = variant === "dark";

  const sizeConfig = {
    sm: {
      icon: "w-10 h-10",
      wordmark: "text-[26px]",
      reg: "text-[9px] -top-0.5 -right-2.5",
      tagline: "text-[7px] tracking-[0.17em] mt-0.5",
      gap: "gap-2.5"
    },
    md: {
      icon: "w-12 h-12",
      wordmark: "text-[32px]",
      reg: "text-[10px] top-0 -right-3",
      tagline: "text-[8px] tracking-[0.2em] mt-1",
      gap: "gap-3"
    },
    lg: {
      icon: "w-14 h-14",
      wordmark: "text-[38px]",
      reg: "text-[11px] top-0.5 -right-3.5",
      tagline: "text-[9px] tracking-[0.22em] mt-1",
      gap: "gap-3.5"
    }
  }[size];

  return (
    <div className={`inline-flex items-center ${sizeConfig.gap} select-none ${className}`}>
      {/* White squircle badge with red swoosh and cursive 'a' */}
      <svg
        viewBox="0 0 100 100"
        className={`${sizeConfig.icon} shrink-0 drop-shadow-sm`}
        aria-hidden="true"
      >
        <path
          d="M50 3 C80 3 97 15 97 50 C97 85 80 97 50 97 C20 97 3 85 3 50 C3 15 20 3 50 3 Z"
          fill="#FFFFFF"
          stroke={isDarkBg ? "none" : "#E5DDD3"}
          strokeWidth={isDarkBg ? "0" : "2"}
        />
        {/* Sweeping red arch above the 'a' */}
        <path
          d="M15.5 45.5 C26 30 49 19 86 19.5 C64 23 39 32 22.5 50.5 C19.5 53 13.5 48.5 15.5 45.5 Z"
          fill="#EC2227"
        />
        {/* Stylized cursive brush lowercase 'a' */}
        <path
          fillRule="evenodd"
          d="M66 39 C58 34 44 33 34 42 C25 50 22 65 26 75 C29 82 39 82 47 74 C52 69 56 61 60 52 L57 67 C55 75 56 80 61 81 C67 82 75 72 80 61 C81 59 79 57 77 59 C72 65 67 70 64 70 C62 70 62 66 64 59 L70 39 C71 37 68 37 66 39 Z M57 44 C53 54 46 65 39 69 C35 71 33 67 34 60 C35 51 42 43 50 42 C54 41.5 56 42.5 57 44 Z"
          fill="#EC2227"
        />
      </svg>

      {/* Wordmark + tagline */}
      <div className="flex flex-col leading-none">
        <div className="relative inline-flex items-baseline w-fit">
          <span
            className={`font-bold lowercase tracking-[-0.02em] leading-[0.88] ${sizeConfig.wordmark} ${
              isDarkBg
                ? "text-white group-hover:text-gray-100"
                : "text-[#1A1A1A] group-hover:text-[#000000]"
            } transition-colors`}
          >
            abcos
          </span>
          <span
            className={`absolute font-semibold ${sizeConfig.reg} ${
              isDarkBg ? "text-white/90" : "text-[#1A1A1A]/80"
            }`}
          >
            ®
          </span>
        </div>

        <span
          className={`uppercase font-semibold whitespace-nowrap text-[#EC2227] ${sizeConfig.tagline}`}
        >
          We Designed Your Desire
        </span>
      </div>
    </div>
  );
}

export default BrandLogo;
