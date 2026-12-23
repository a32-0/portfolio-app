type Props = {
  suggestions: string[]
  onSelect: (prompt: string) => void
}

export default function SuggestionsList({ suggestions, onSelect }: Props) {
  if (suggestions.length === 0) return null

  return (
    <div className="flex flex-col">
      {suggestions.map((prompt) => (
        <button
          key={prompt}
          type="button"
          onClick={() => onSelect(prompt)}
          className="text-chat-text hover:bg-chat-accent focus-visible:bg-chat-accent before:bg-chat-divider relative -mx-4 flex items-start justify-between gap-4 p-4 text-left text-base leading-[1.3] font-semibold transition-colors duration-200 before:absolute before:inset-x-4 before:top-0 before:h-px hover:text-white hover:before:opacity-0 focus-visible:text-white focus-visible:-outline-offset-3 focus-visible:before:opacity-0 motion-reduce:transition-none"
        >
          {prompt}
          <span aria-hidden="true">→</span>
        </button>
      ))}
    </div>
  )
}
