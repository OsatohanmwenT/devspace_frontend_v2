import type { SocialProvider } from "../api/auth-api";

const ICON = "size-5 flex-none";

function GitHubIcon() {
  return (
    <svg
      className={`${ICON} text-neutral-900 dark:text-night-ink`}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg className={ICON} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.17a5.28 5.28 0 0 1-2.29 3.46v2.87h3.7C21.74 18.8 23 15.8 23 12.27Z"
      />
      <path
        fill="#34A853"
        d="M12 23.5c3.1 0 5.7-1.03 7.58-2.78l-3.7-2.87c-1.03.69-2.34 1.1-3.88 1.1-2.98 0-5.5-2.01-6.4-4.72H1.78v2.96A11.5 11.5 0 0 0 12 23.5Z"
      />
      <path
        fill="#FBBC05"
        d="M5.6 14.23a6.9 6.9 0 0 1 0-4.46V6.81H1.78a11.5 11.5 0 0 0 0 10.38l3.82-2.96Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.05c1.69 0 3.2.58 4.39 1.72l3.29-3.29C17.7 1.62 15.1.5 12 .5 7.5.5 3.6 3.07 1.78 6.81L5.6 9.77C6.5 7.06 9.02 5.05 12 5.05Z"
      />
    </svg>
  );
}

function MicrosoftIcon() {
  return (
    <svg className={ICON} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#F25022" d="M2 2h9.5v9.5H2z" />
      <path fill="#7FBA00" d="M12.5 2H22v9.5h-9.5z" />
      <path fill="#00A4EF" d="M2 12.5h9.5V22H2z" />
      <path fill="#FFB900" d="M12.5 12.5H22V22h-9.5z" />
    </svg>
  );
}

export const PROVIDER_ICONS: Record<SocialProvider, () => React.JSX.Element> = {
  github: GitHubIcon,
  google: GoogleIcon,
  microsoft: MicrosoftIcon,
};
