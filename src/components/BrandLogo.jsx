function BrandLogo({ variant = "dark", size = "sm", className = "" }) {
  const isDarkBg = variant === "dark";

  const sizeConfig = {
    sm: {
      icon: "w-9 h-9",
      wordmark: "text-xl sm:text-2xl",
      gap: "gap-2.5"
    },
    md: {
      icon: "w-10 h-10 sm:w-11 sm:h-11",
      wordmark: "text-2xl sm:text-[28px]",
      gap: "gap-2.5 sm:gap-3"
    },
    lg: {
      icon: "w-12 h-12 sm:w-14 sm:h-14",
      wordmark: "text-3xl sm:text-[34px]",
      gap: "gap-3"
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

      {/* Wordmark */}
      <span
        className={`font-bold lowercase tracking-tight leading-none ${sizeConfig.wordmark} ${
          isDarkBg
            ? "text-white group-hover:text-gray-100"
            : "text-[#1A1A1A] group-hover:text-[#000000]"
        } transition-colors`}
      >
        abcos
      </span>
    </div>
  );
}

export default BrandLogo;
