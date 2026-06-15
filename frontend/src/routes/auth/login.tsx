import { LoginForm } from '#/components/form/login'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/login')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex flex-col items-center justify-center mx-auto h-screen">
      <LoginForm />
    </div>
  )
}
