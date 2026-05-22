import { createFileRoute } from '@tanstack/react-router'
import UJPForm from '../components/UJPForm'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return <UJPForm />
}
