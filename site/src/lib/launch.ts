/**
 * Early recruiter launch. Flip these when cases and About are ready.
 * Local dev shows the featured case studies. Production stays coming soon.
 */
const isDev = process.env.NODE_ENV === "development";

export const launch = {
  wip: true,
  hideAbout: true,
  hideWork: !isDev,
} as const;
