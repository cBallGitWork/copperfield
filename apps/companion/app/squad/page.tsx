import { redirect } from "next/navigation";
import SquadIndex from "./SquadIndex";
import { signedIn } from "../session";
import SectionNav from "../league/SectionNav";
import { teamPick } from "./routes";
import { MORE } from "../components/shell/sections";
import { returnTo, signInFor } from "../playersGate";
import { SQUADS, titled } from "../titles";

// Every squad, and the sign-in: reached from More, so its back plate goes there, and on the desk from League's strip,
// which it wears there with Squads lit. A `?team=` goes to that squad. A signed-out `?next=`, the gate's old address,
// goes on to Data's sign-in before any league read: crawlers followed the gate here and paid one each (17 Nov 2026).

export const revalidate = 30;

export const metadata = titled(SQUADS);

export default async function SquadsPage({
  searchParams,
}: {
  /** A squad's team picker submits here: `team` and the week it was showing. */
  searchParams: Promise<{ team?: string; gw?: string; next?: string }>;
}) {
  const { team, gw, next } = await searchParams;
  const pick = teamPick(team, gw);
  if (pick !== null) redirect(pick);
  const after = returnTo(next) ?? undefined;
  if (after !== undefined && !(await signedIn())) redirect(signInFor(after));
  return (
    <SquadIndex
      back={MORE}
      next={after}
      nav={
        <div className="max-lg:hidden">
          <SectionNav current="squads" />
        </div>
      }
    />
  );
}
