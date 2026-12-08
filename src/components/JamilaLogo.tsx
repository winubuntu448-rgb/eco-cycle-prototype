interface JamilaLogoProps {
  variant?: 'light' | 'dark';
  size?: number;
  showText?: boolean;
}

export function JamilaLogo({
  variant = 'light',
  size = 44,
  showText = false,
}: JamilaLogoProps) {
  const topArcColor = variant === 'dark' ? '#FFFFFF' : '#0F5C45';
  const leafColor = '#7AC143';
  const dotColor = '#E9A23B';
  const veinColor = variant === 'dark' ? '#0F5C45' : '#F6F3EA';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="شعار جميلة سيكل"
      >
        {/* Top circular arrow */}
        <path
          d="M 22 58 A 30 30 0 0 1 74 26"
          stroke={topArcColor}
          strokeWidth="11"
          strokeLinecap="round"
        />
        <polygon points="83,33 65,31 76,16" fill={topArcColor} />

        {/* Bottom circular arrow */}
        <path
          d="M 78 42 A 30 30 0 0 1 26 74"
          stroke={leafColor}
          strokeWidth="11"
          strokeLinecap="round"
        />
        <polygon points="17,67 35,69 24,84" fill={leafColor} />

        {/* Center Leaf */}
        <path
          d="M 35 65 C 35 45, 50 35, 65 35 C 65 50, 55 65, 35 65 Z"
          fill={leafColor}
        />
        <path
          d="M 39 61 L 59 41"
          stroke={veinColor}
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Golden Sun / Reward Dot */}
        <circle cx="43" cy="36" r="5.5" fill={dotColor} />
      </svg>

      {showText && (
        <div className="leading-tight">
          <span
            className={`block font-[Cairo] text-lg font-extrabold tracking-tight ${
              variant === 'dark' ? 'text-white' : 'text-[#0F5C45]'
            }`}
          >
            جميلة سيكل
          </span>
          <span
            className={`block font-[Cairo] text-[10px] font-bold tracking-[0.16em] ${
              variant === 'dark' ? 'text-[#F6F3EA]/80' : 'text-[#14261F]/70'
            }`}
          >
            JAMILA CYCLE
          </span>
        </div>
      )}
    </div>
  );
}
