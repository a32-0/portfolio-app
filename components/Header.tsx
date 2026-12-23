import { getChatSources } from '@/lib/chatbot/site-content'
import Navigation from './Navigation'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50" id="home">
      <Navigation chatSources={getChatSources()} />
    </header>
  )
}
