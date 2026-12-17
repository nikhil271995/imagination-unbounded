export function MaisonEmblem({
  variant = 'light',
  className = 'h-9 w-9'
}: {
  variant?: 'light' | 'dark';
  className?: string;
}) {
  const primary = variant === 'dark' ? '#F7F7F4' : '#11221C';
  const cobalt = variant === 'dark' ? '#9DB8CE' : '#23476B';
  const malachite = variant === 'dark' ? '#7CC3A8' : '#1B6B50';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M60 14 C69 27, 75 46, 63 72 C61.5 75, 58.5 75, 57 72 C45 46, 51 27, 60 14 Z"
        fill={primary}
      />
      <path
        d="M54 76 C31 71, 16 51, 24 27 C34 33, 47 50, 56 72 C56.8 74.2, 55.8 76.4, 54 76 Z"
        fill={primary}
      />
      <path
        d="M66 76 C89 71, 104 51, 96 27 C86 33, 73 50, 64 72 C63.2 74.2, 64.2 76.4, 66 76 Z"
        fill={cobalt}
      />
      <path
        d="M44 77 C30 78, 19 72, 14 63 C25 65, 36 69, 46 75 C47 75.7, 45.8 77.1, 44 77 Z"
        fill={malachite}
      />
      <path
        d="M76 77 C90 78, 101 72, 106 63 C95 65, 84 69, 74 75 C73 75.7, 74.2 77.1, 76 77 Z"
        fill={malachite}
      />
      <path
        d="M22 93 C35 83, 49 85, 60 91 C71 97, 85 98, 98 88 C86 102, 72 101, 60 94 C48 87, 34 88, 22 93 Z"
        fill={primary}
      />
      <path
        d="M26 98 C39 103, 50 97, 60 91 C70 85, 81 82, 93 86 C82 86, 71 89, 60 94 C49 99, 37 104, 26 98 Z"
        fill={cobalt}
        opacity="0.82"
      />
    </svg>
  );
}

export function MaisonLogo({
  variant = 'light',
  showSubtitle = false
}: {
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
}) {
  const titleColor = variant === 'dark' ? 'text-canvas' : 'text-forest';
  const accentColor = variant === 'dark' ? 'text-[#9DB8CE]' : 'text-cobalt';
  const subColor = variant === 'dark' ? 'text-canvas/65' : 'text-slate';
  const dividerColor =
    variant === 'dark' ? 'bg-canvas/20' : 'bg-hairline';

  return (
    <span className="inline-flex items-center gap-3.5">
      <MaisonEmblem variant={variant} className="h-9 w-9 shrink-0" />
      <span className={`hidden h-7 w-px sm:block ${dividerColor}`} aria-hidden />
      <span className="flex flex-col">
        <span
          className={`font-display text-2xl leading-none tracking-tight ${titleColor}`}
        >
          Imagination <em className={`italic ${accentColor}`}>Unbounded</em>
        </span>
        {showSubtitle ? (
          <span
            className={`mt-1 font-mono text-[0.5625rem] uppercase tracking-[0.2em] ${subColor}`}
          >
            One-Stroke Botanical Atelier · Neha
          </span>
        ) : null}
      </span>
    </span>
  );
}
