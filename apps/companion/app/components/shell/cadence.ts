/** Seconds until the next poll: the live rate inside a match window, its opening if nearer than the idle rate, else idle.
 *  `liveIn` is as the server gave it; `elapsed` is the seconds since it arrived. */
export function nextPoll(
  liveIn: number | null,
  elapsed: number,
  rates: { live: number; idle: number },
): number {
  if (liveIn === null) return rates.idle;
  const remaining = liveIn - elapsed;
  if (remaining <= 0) return rates.live;
  return Math.min(remaining, rates.idle);
}

/** Seconds until a second refresh after the app opens or comes back in a match window or while Live is offered, or null
 *  for none: a read past its lifetime answers the first with its old reading and fetches behind it. `since` is null on a
 *  cold open. */
export function settleAfter(
  liveIn: number | null,
  elapsed: number,
  since: number | null,
  liveOffered: boolean,
  rules: { lifetime: number; settle: number },
): number | null {
  const inWindow = liveIn !== null && liveIn - elapsed <= 0;
  if (!inWindow && !liveOffered) return null;
  if (since !== null && since <= rules.lifetime) return null;
  return rules.settle;
}

/** Seconds until a second refresh after a tap onto another page, or null: the tap drew a copy fetched ahead, which a read
 *  past its lifetime answered with its old reading. `from` is null on the open, which `settleAfter` decides. */
export function landedAfter(from: string | null, to: string, settle: number): number | null {
  return from === null || from === to ? null : settle;
}
