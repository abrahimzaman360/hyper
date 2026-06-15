import { Button } from "#/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="flex flex-col items-center justify-center mx-auto h-screen">
      <h1 className="text-3xl font-bold">Welcome to SleepCord</h1>
      <p>Interact with people while you sleep (:</p>

      <div className="pt-16 flex gap-4 flex-col items-center justify-center">
        <h3>Please navigate to following:</h3>

        <div className="flex gap-3 flex-row">
          <Button type="button" asChild>
            <Link to="/auth/register">
              Register
            </Link>
          </Button>
          <Button type="button" asChild>
            <Link to="/auth/login">
              Login
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
