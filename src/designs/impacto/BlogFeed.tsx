'use client'

// Feed del blog: filtro por categoría (en la URL, ?c=…) y la primera publicación visible en grande.
import { useSearchParams } from 'next/navigation'

type Item = { id: number; category: string; tile: React.ReactNode; featured: React.ReactNode }
type Props = {
  categories: { value: string; label: string }[]
  items: Item[]
  label: string
  empty: string
}

export function BlogFeed(props: Props) {
  const searchParams = useSearchParams()
  const c = searchParams.get('c')
  const active = c && props.categories.some((cat) => cat.value === c) ? c : 'all'
  const select = (value: string) => {
    const url = new URL(window.location.href)
    if (value === 'all') url.searchParams.delete('c')
    else url.searchParams.set('c', value)
    window.history.replaceState(null, '', url)
  }
  return <BlogFeedView {...props} active={active} onSelect={select} />
}

export function BlogFeedView({
  categories,
  items,
  label,
  empty,
  active = 'all',
  onSelect,
}: Props & { active?: string; onSelect?: (value: string) => void }) {
  const visible = items.filter((i) => active === 'all' || i.category === active)
  const [first, ...rest] = visible
  return (
    <>
      <div role="tablist" aria-label={label} className="imp-scroll-x -mx-5 mb-10 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {categories.map((cat) => {
          const on = cat.value === active
          return (
            <button
              key={cat.value}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onSelect?.(cat.value)}
              className={`shrink-0 px-4 py-3 text-[0.64rem] font-extrabold tracking-[0.16em] whitespace-nowrap uppercase transition ${
                on ? 'bg-ink text-white' : 'bg-[#f1f4fb] text-ink hover:bg-accent hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>
      {first ? (
        <>
          <div className="mb-3">{first.featured}</div>
          {rest.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((i) => (
                <div key={i.id}>{i.tile}</div>
              ))}
            </div>
          )}
        </>
      ) : (
        <p className="bg-[#f1f4fb] p-10 text-center text-muted">{empty}</p>
      )}
    </>
  )
}
