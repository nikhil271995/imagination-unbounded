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
        <linearGradient id={`${uid}-fc`} x1="52" y1="74" x2="66" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#C92A35' : '#9B1B26'} />
          <stop offset="52%" stopColor={dark ? '#ED553B' : '#D93B2B'} />
          <stop offset="100%" stopColor={dark ? '#FCD35A' : '#F4BC38'} />
        </linearGradient>
        <linearGradient id={`${uid}-fl`} x1="55" y1="75" x2="22" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#BA2530' : '#8F1722'} />
          <stop offset="50%" stopColor={dark ? '#EA5038' : '#D63B2C'} />
          <stop offset="100%" stopColor={dark ? '#FDE06B' : '#F6C945'} />
        </linearGradient>
        <linearGradient id={`${uid}-fr`} x1="65" y1="75" x2="98" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#C82A34' : '#A11E28'} />
          <stop offset="48%" stopColor={dark ? '#F16A39' : '#E2542D'} />
          <stop offset="100%" stopColor={dark ? '#FDE273' : '#F7CF4A'} />
        </linearGradient>
        <linearGradient id={`${uid}-wl`} x1="46" y1="77" x2="14" y2="63" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#C92D34' : '#A82026'} />
          <stop offset="55%" stopColor={dark ? '#EE7236' : '#E25E28'} />
          <stop offset="100%" stopColor={dark ? '#FCD25B' : '#F5C33E'} />
        </linearGradient>
        <linearGradient id={`${uid}-wr`} x1="74" y1="77" x2="106" y2="63" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#C92D34' : '#A82026'} />
          <stop offset="55%" stopColor={dark ? '#EE7236' : '#E25E28'} />
          <stop offset="100%" stopColor={dark ? '#FCD25B' : '#F5C33E'} />
        </linearGradient>
        <linearGradient id={`${uid}-ig`} x1="22" y1="93" x2="98" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#399968' : '#145337'} />
          <stop offset="50%" stopColor={dark ? '#65BA85' : '#298452'} />
          <stop offset="100%" stopColor={dark ? '#A8DFAC' : '#76BF73'} />
        </linearGradient>
        <linearGradient id={`${uid}-io`} x1="26" y1="98" x2="93" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={dark ? '#DE5D23' : '#B83F14'} />
          <stop offset="52%" stopColor={dark ? '#F48F38' : '#E56F20'} />
          <stop offset="100%" stopColor={dark ? '#FCC668' : '#F7A938'} />
        </linearGradient>
      </defs>

      <path d="M60 14 C69 27, 75 46, 63 72 C61.5 75, 58.5 75, 57 72 C45 46, 51 27, 60 14 Z" fill={`url(#${uid}-fc)`} />
      <path d="M60 21 C63.5 34, 64.5 48, 60 66 C56.5 48, 57.5 34, 60 21 Z" fill="#FCE79C" opacity="0.32" />
      <path d="M54 76 C31 71, 16 51, 24 27 C34 33, 47 50, 56 72 C56.8 74.2, 55.8 76.4, 54 76 Z" fill={`url(#${uid}-fl)`} />
      <path d="M27 32 C34 40, 44 54, 51 70 C40 62, 31 47, 27 32 Z" fill="#FCE79C" opacity="0.26" />
      <path d="M66 76 C89 71, 104 51, 96 27 C86 33, 73 50, 64 72 C63.2 74.2, 64.2 76.4, 66 76 Z" fill={`url(#${uid}-fr)`} />
      <path d="M93 32 C86 40, 76 54, 69 70 C80 62, 89 47, 93 32 Z" fill="#FCE79C" opacity="0.26" />
      <path d="M44 77 C30 78, 19 72, 14 63 C25 65, 36 69, 46 75 C47 75.7, 45.8 77.1, 44 77 Z" fill={`url(#${uid}-wl)`} />
      <path d="M76 77 C90 78, 101 72, 106 63 C95 65, 84 69, 74 75 C73 75.7, 74.2 77.1, 76 77 Z" fill={`url(#${uid}-wr)`} />
      <path d="M22 93 C35 83, 49 85, 60 91 C71 97, 85 98, 98 88 C86 102, 72 101, 60 94 C48 87, 34 88, 22 93 Z" fill={`url(#${uid}-ig)`} />
      <path d="M26 98 C39 103, 50 97, 60 91 C70 85, 81 82, 93 86 C82 86, 71 89, 60 94 C49 99, 37 104, 26 98 Z" fill={`url(#${uid}-io)`} opacity="0.92" />
    </svg>
  );
}

export function MaisonLogo({
  variant = 'light'
}: {
  variant?: 'light' | 'dark';
}) {
  const titleColor = variant === 'dark' ? 'text-canvas' : 'text-forest';
  const accentColor = variant === 'dark' ? 'text-[#FCD35A]' : 'text-[#A82026]';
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
