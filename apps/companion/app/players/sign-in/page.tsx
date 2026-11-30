import SignIn from "../../squad/SignIn";
import PageHeader from "../../components/shell/PageHeader";
import { returnTo } from "../../playersGate";
import { SCOUT, titled } from "../../titles";

// Data's sign-in, where the gate sends a reader with no team: the code box alone, no league read, and the rail lights Data.

export const metadata = titled(SCOUT);

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <div className="flex flex-col gap-3">
      <PageHeader title={SCOUT} />
      <SignIn next={returnTo(next) ?? undefined} />
    </div>
  );
}
