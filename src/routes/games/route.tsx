import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/games')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>Hello "/games"!
      <Outlet/>
    </div>
  )
}
