import { useId } from 'react';

export function MaisonEmblem({
  variant = 'light',
  className = 'h-9 w-9'
}: {
  variant?: 'light' | 'dark';
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const dark = variant === 'dark';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={`${uid}-c`} x1="48" y1="74" x2="68" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#C85A44' : '#8A2D2B'} />
          <stop offset="55%" stopColor={dark ? '#E79E68' : '#C85A44'} />
          <stop offset="100%" stopColor={dark ? '#F7E3C6' : '#E7A167'} />
        </linearGradient>
        <linearGradient id={`${uid}-l`} x1="56" y1="76" x2="22" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#3E8F73' : '#11221C'} />
          <stop offset="60%" stopColor={dark ? '#87C7AC' : '#1F5945'} />
          <stop offset="100%" stopColor={dark ? '#F4F5F0' : '#6EB093'} />
        </linearGradient>
        <linearGradient id={`${uid}-r`} x1="64" y1="76" x2="98" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#4A7CA8' : '#172E4A'} />
          <stop offset="58%" stopColor={dark ? '#9BBEDB' : '#295A87'} />
          <stop offset="100%" stopColor={dark ? '#F4F5F0' : '#82AED1'} />
        </linearGradient>
        <linearGradient id={`${uid}-ll`} x1="46" y1="77" x2="14" y2="63" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#49987A' : '#154736'} />
          <stop offset="100%" stopColor={dark ? '#B6DFC6' : '#68A36E'} />
        </linearGradient>
        <linearGradient id={`${uid}-lr`} x1="74" y1="77" x2="106" y2="63" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#49987A' : '#154736'} />
          <stop offset="100%" stopColor={dark ? '#B6DFC6' : '#68A36E'} />
        </linearGradient>
        <linearGradient id={`${uid}-ra`} x1="22" y1="93" x2="98" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#87C7AC' : '#11221C'} />
          <stop offset="50%" stopColor={dark ? '#B6DFC6' : '#1F644C'} />
          <stop offset="100%" stopColor={dark ? '#F7F7F4' : '#6EB093'} />
        </linearGradient>
        <linearGradient id={`${uid}-rb`} x1="26" y1="98" x2="93" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#9BBEDB' : '#23476B'} />
          <stop offset="55%" stopColor={dark ? '#E79E68' : '#A84738'} />
          <stop offset="100%" stopColor={dark ? '#F7E3C6' : '#DF955B'} />
        </linearGradient>
      </defs>

      <path d="M60 14 C69 27, 75 46, 63 72 C61.5 75, 58.5 75, 57 72 C45 46, 51 27, 60 14 Z" fill={`url(#${uid}-c)`} />
      <path d="M60 22 C63.5 34, 64.5 48, 60 66 C56.5 48, 57.5 34, 60 22 Z" fill="#F7E5C8" opacity="0.28" />
      <path d="M54 76 C31 71, 16 51, 24 27 C34 33, 47 50, 56 72 C56.8 74.2, 55.8 76.4, 54 76 Z" fill={`url(#${uid}-l)`} />
      <path d="M27 32 C34 40, 44 54, 51 70 C40 62, 31 47, 27 32 Z" fill="#B7DEC9" opacity="0.22" />
      <path d="M66 76 C89 71, 104 51, 96 27 C86 33, 73 50, 64 72 C63.2 74.2, 64.2 76.4, 66 76 Z" fill={`url(#${uid}-r)`} />
      <path d="M93 32 C86 40, 76 54, 69 70 C80 62, 89 47, 93 32 Z" fill="#CFE3F2" opacity="0.24" />
      <path d="M44 77 C30 78, 19 72, 14 63 C25 65, 36 69, 46 75 C47 75.7, 45.8 77.1, 44 77 Z" fill={`url(#${uid}-ll)`} />
      <path d="M76 77 C90 78, 101 72, 106 63 C95 65, 84 69, 74 75 C73 75.7, 74.2 77.1, 76 77 Z" fill={`url(#${uid}-lr)`} />
      <path d="M22 93 C35 83, 49 85, 60 91 C71 97, 85 98, 98 88 C86 102, 72 101, 60 94 C48 87, 34 88, 22 93 Z" fill={`url(#${uid}-ra)`} />
      <path d="M26 98 C39 103, 50 97, 60 91 C70 85, 81 82, 93 86 C82 86, 71 89, 60 94 C49 99, 37 104, 26 98 Z" fill={`url(#${uid}-rb)`} opacity="0.9" />
    </svg>
  );
}

export function MaisonLogo({
  variant = 'light'
}: {
  variant?: 'light' | 'dark';
}) {
  const titleColor = variant === 'dark' ? 'text-canvas' : 'text-forest';
  const accentColor = variant === 'dark' ? 'text-[#9DB8CE]' : 'text-cobalt';
  const dividerColor =
    variant === 'dark' ? 'bg-canvas/20' : 'bg-hairline';

  return (
    <span className="inline-flex items-center gap-3.5">
      <MaisonEmblem variant={variant} className="h-9 w-9 shrink-0" />
      <span className={`hidden h-7 w-px sm:block ${dividerColor}`} aria-hidden />
      <span
        className={`font-display text-2xl leading-none tracking-tight ${titleColor}`}
      >
        Imagination <em className={`italic ${accentColor}`}>Unbounded</em>
      </span>
    </span>
  );
}
