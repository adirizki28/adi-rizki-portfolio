import React from "react";

/**
 * Monochrome Logoipsum placeholder marks.
 * Replace each item with real client SVG/Image logos inside `public/images/clients/`
 * when ready.
 */
export interface ClientLogo {
  id: string;
  name: string;
  mark: React.ReactNode;
}

export const logoIpsumClients: ClientLogo[] = [
  {
    id: "logo-1",
    name: "Logoipsum Studio",
    mark: (
      <svg className="h-6 w-auto" viewBox="0 0 132 28" fill="none" aria-label="Logoipsum 1">
        <circle cx="12" cy="14" r="9" fill="currentColor" opacity="0.85" />
        <circle cx="12" cy="14" r="4" fill="#FFFFFF" />
        <text x="28" y="19" fill="currentColor" fontSize="14" fontWeight="700" fontFamily="inherit">
          logoipsum
        </text>
      </svg>
    ),
  },
  {
    id: "logo-2",
    name: "Logoipsum Labs",
    mark: (
      <svg className="h-6 w-auto" viewBox="0 0 128 28" fill="none" aria-label="Logoipsum 2">
        <rect x="4" y="6" width="16" height="16" rx="4" fill="currentColor" opacity="0.85" />
        <path d="M9 14h6M12 11v6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <text x="27" y="19" fill="currentColor" fontSize="14" fontWeight="700" letterSpacing="-0.02em" fontFamily="inherit">
          IPSUM
        </text>
        <text x="72" y="19" fill="currentColor" fontSize="14" fontWeight="500" opacity="0.7" fontFamily="inherit">
          LABS
        </text>
      </svg>
    ),
  },
  {
    id: "logo-3",
    name: "Logoipsum Digital",
    mark: (
      <svg className="h-6 w-auto" viewBox="0 0 134 28" fill="none" aria-label="Logoipsum 3">
        <path d="M12 4L21 22H3L12 4Z" fill="currentColor" opacity="0.85" />
        <circle cx="12" cy="17" r="2.5" fill="#FFFFFF" />
        <text x="28" y="19" fill="currentColor" fontSize="14" fontWeight="600" fontFamily="inherit">
          Logoipsum°
        </text>
      </svg>
    ),
  },
  {
    id: "logo-4",
    name: "Logoipsum Tech",
    mark: (
      <svg className="h-6 w-auto" viewBox="0 0 124 28" fill="none" aria-label="Logoipsum 4">
        <circle cx="8" cy="10" r="3.5" fill="currentColor" />
        <circle cx="17" cy="10" r="3.5" fill="currentColor" opacity="0.55" />
        <circle cx="8" cy="18" r="3.5" fill="currentColor" opacity="0.55" />
        <circle cx="17" cy="18" r="3.5" fill="currentColor" />
        <text x="28" y="19" fill="currentColor" fontSize="14" fontWeight="700" fontFamily="inherit">
          logoipsum
        </text>
      </svg>
    ),
  },
  {
    id: "logo-5",
    name: "Logoipsum Co",
    mark: (
      <svg className="h-6 w-auto" viewBox="0 0 122 28" fill="none" aria-label="Logoipsum 5">
        <rect x="3" y="6" width="8" height="16" rx="4" fill="currentColor" opacity="0.85" />
        <rect x="13" y="10" width="8" height="12" rx="4" fill="currentColor" opacity="0.45" />
        <text x="28" y="19" fill="currentColor" fontSize="14" fontWeight="700" fontFamily="inherit">
          ipsum.co
        </text>
      </svg>
    ),
  },
  {
    id: "logo-6",
    name: "Logoipsum Studio X",
    mark: (
      <svg className="h-6 w-auto" viewBox="0 0 130 28" fill="none" aria-label="Logoipsum 6">
        <path
          d="M4 14a8 8 0 0 1 16 0"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="12" cy="18" r="3" fill="currentColor" />
        <text x="27" y="19" fill="currentColor" fontSize="14" fontWeight="600" letterSpacing="0.02em" fontFamily="inherit">
          LOGOIPSUM
        </text>
      </svg>
    ),
  },
];
