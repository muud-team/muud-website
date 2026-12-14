export type SocialNetwork = "instagram" | "linkedin" | "facebook";

/**
 * Brand glyphs drawn on a 24px grid and centred on it, so they sit in the
 * middle of whatever tile holds them. They take their colour from the parent
 * (currentColor). Always decorative: the link text names the network.
 */
export default function SocialIcon({ network, size = 20 }: { network: SocialNetwork; size?: number }) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none">
      {network === "instagram" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5.2" stroke="currentColor" strokeWidth="2.1" />
          <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="2.1" />
          <circle cx="17.3" cy="6.7" r="1.25" fill="currentColor" />
        </>
      )}
      {network === "linkedin" && (
        <>
          <rect x="3.2" y="9" width="4" height="12" rx=".6" fill="currentColor" />
          <circle cx="5.2" cy="5" r="2.25" fill="currentColor" />
          <path
            d="M10 9.6c0-.33.27-.6.6-.6h2.9c.33 0 .6.27.6.6v1.1c.72-1.08 1.94-1.95 3.86-1.95 3.18 0 4.24 2.02 4.24 5.1v6.55c0 .33-.27.6-.6.6h-2.8a.6.6 0 0 1-.6-.6v-5.9c0-1.52-.36-2.66-1.88-2.66-1.6 0-2.12 1.17-2.12 2.72v5.84c0 .33-.27.6-.6.6h-2.6a.6.6 0 0 1-.6-.6z"
            fill="currentColor"
          />
        </>
      )}
      {network === "facebook" && (
        <path
          d="M13.6 21v-7.6h2.55l.4-3.1H13.6V8.43c0-.9.26-1.5 1.55-1.5h1.6V4.15a21 21 0 0 0-2.35-.12c-2.33 0-3.92 1.42-3.92 4.03v2.24H7.85v3.1h2.63V21z"
          fill="currentColor"
        />
      )}
    </svg>
  );
}
