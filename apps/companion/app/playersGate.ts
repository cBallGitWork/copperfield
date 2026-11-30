import { LEAGUE_TIMEZONE } from "@epl/core";

// The player section is for the league's managers: crawlers walked its every sort and filter, each an uncached render
// (Craig, 17 Nov 2026: "have to enter the code to get signed in to access that section"). A refused reader signs in on
// the section's own page, so the rail lights Data there (30 Nov 2026: on `/squad` it lit Draft).

/** The section only a signed-in manager reads. */
export const GATED = "/players";

/** The section's sign-in: under it, so the rail lights Data, and left open, or nobody could reach it. */
export const SIGN_IN = `${GATED}/sign-in`;

/** Whether a path is in the gated section: `/players` and everything under it, never `/playersfoo`, never its sign-in. */
export function gated(pathname: string): boolean {
  return pathname !== SIGN_IN && (pathname === GATED || pathname.startsWith(`${GATED}/`));
}

/** The section's sign-in, carrying the page a refused reader asked for. */
export function signInFor(pathAndQuery: string): string {
  return `${SIGN_IN}?next=${encodeURIComponent(pathAndQuery)}`;
}

/** The page to land on after signing in, or null: only ever inside the gated section, so `next` sends nobody off-site. */
export function returnTo(raw: unknown): string | null {
  if (typeof raw !== "string" || raw.includes("\\")) return null;
  return gated(raw.split(/[?#]/)[0]) ? raw : null;
}

/** London hours the section is offline for everybody, from `from` up to `to` (Craig, 17 Nov 2026: "between midnight
 *  and 7am take that page offline"): nobody in the league reads it then, and a crawler would. */
export const CLOSED_HOURS = { from: 0, to: 7 } as const;

/** The London hour, 0 to 23, at an instant. */
export function londonHour(at: Date): number {
  return Number(new Intl.DateTimeFormat("en-GB", { timeZone: LEAGUE_TIMEZONE, hour: "2-digit", hourCycle: "h23" }).format(at));
}

/** Whether the section is offline at an instant. */
export function closedAt(at: Date): boolean {
  const hour = londonHour(at);
  return hour >= CLOSED_HOURS.from && hour < CLOSED_HOURS.to;
}

/** What a reader sees overnight: one line, served by the proxy, so the night costs no render. */
export const CLOSED_PAGE = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Players — closed overnight</title><body style="font-family:system-ui;padding:2rem;background:#0b0f14;color:#e6e6e6"><p>The player section is closed from midnight to 7am. <a href="/" style="color:inherit">Back to the paper</a></p>`;
