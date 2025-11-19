import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/izran')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/izran"!</div>
}
