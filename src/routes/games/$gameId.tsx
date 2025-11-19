import { createFileRoute, useParams } from '@tanstack/react-router'

export const Route = createFileRoute('/games/$gameId')({
  component: RouteComponent,
})

function RouteComponent() {
  let { gameId } = useParams({ from: '/games/$gameId' })
  console.log(gameId)
  
  return <div>Hello {gameId}</div>
}
