import Link from 'next/link'

type Props = {
  paths: string[]
  labels: ReadonlyMap<string, string>
  onNavigate: () => void
}

export default function SourceLinks({ paths, labels, onNavigate }: Props) {
  const links = paths.filter((path) => labels.has(path))
  if (links.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2 pl-10">
      {links.map((path) => (
        <Link
          key={path}
          href={path}
          onClick={onNavigate}
          className="bg-chat-surface text-chat-text-muted rounded-[30px] px-4 py-2 text-sm transition-colors hover:bg-white/5"
        >
          ↗ {labels.get(path)}
        </Link>
      ))}
    </div>
  )
}
