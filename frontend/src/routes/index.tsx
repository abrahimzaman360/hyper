import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="flex flex-col items-center justify-center mx-auto h-screen">
      <h1 className="text-3xl font-bold animation-fade">Hello World!</h1>
    </div>
  );
}
