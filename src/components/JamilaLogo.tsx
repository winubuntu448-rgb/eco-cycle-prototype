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
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <img
        src="./images/jamila-logo.png"
        alt="شعار جميلة سيكل - JAMILA CYCLE"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="shrink-0 rounded-xl object-cover shadow-xs"
      />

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
              variant === 'dark' ? 'text-[#F6F3EA]/85' : 'text-[#14261F]/70'
            }`}
          >
            JAMILA CYCLE
          </span>
        </div>
      )}
    </div>
  );
}
