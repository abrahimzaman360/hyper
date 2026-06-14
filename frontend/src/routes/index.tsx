import { RegisterForm } from "#/components/form/register";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="flex flex-col items-center justify-center mx-auto h-screen">
      <RegisterForm />
    </div>
  );
}
