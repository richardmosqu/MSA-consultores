'use client'

// Blog de la propuesta D: chips de categoría (con conteo) y retícula bento — la primera publicación
// visible va destacada, las dos siguientes en filas compactas y el resto en tarjetas.
// La categoría queda en la URL (?c=noticias), como en el filtro general.
import { useSearchParams } from 'next/navigation'

type Item = { id: number; category: string; feature: React.ReactNode; row: React.ReactNode; card: React.ReactNode }
type Props = {
  categories: { value: string; label: string }[]
  items: Item[]
  label: string
  empty: string
}

export function BlogBoard(props: Props) {
  const searchParams = useSearchParams()
  const c = searchParams.get('c')
  const active = c && props.categories.some((cat) => cat.value === c) ? c : 'all'
  const select = (value: string) => {
    const url = new URL(window.location.href)
    if (value === 'all') url.searchParams.delete('c')
    else url.searchParams.set('c', value)
    window.history.replaceState(null, '', url)
  }
  return <BlogBoardView {...props} active={active} onSelect={select} />
}

export function BlogBoardView({
  categories,
  items,
  label,
  empty,
  active = 'all',
  onSelect,
}: Props & { active?: string; onSelect?: (value: string) => void }) {
  const visible = items.filter((i) => active === 'all' || i.category === active)
  const count = (value: string) => (value === 'all' ? items.length : items.filter((i) => i.category === value).length)
  const [first, ...rest] = visible
  const side = rest.slice(0, 3)
  const below = rest.slice(3)
  return (
    <>
      <div role="tablist" aria-label={label} className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => {
          const on = cat.value === active
          return (
            <button
              key={cat.value}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onSelect?.(cat.value)}
              className={`inline-flex items-center gap-2.5 rounded-full py-2 pr-2 pl-4 text-sm font-semibold transition ${
                on ? 'bg-ink text-white' : 'bg-surface text-ink hover:bg-pop'
              }`}
            >
              {cat.label}
              <span
                className={`grid h-6 min-w-6 place-items-center rounded-full px-1.5 font-display text-sm tabular-nums ${on ? 'bg-pop text-ink' : 'bg-white text-muted'}`}
              >
                {count(cat.value)}
              </span>
            </button>
          )
        })}
      </div>
      {first ? (
        <div key={active} className="dn-swap grid gap-3 lg:grid-cols-12">
          <div className={side.length ? 'lg:col-span-7' : 'lg:col-span-12'}>{first.feature}</div>
          {side.length > 0 && (
            <div className="grid gap-3 lg:col-span-5">
              {side.map((i) => (
                <div key={i.id}>{i.row}</div>
              ))}
            </div>
          )}
          {below.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-3">
              {below.map((i) => (
                <div key={i.id}>{i.card}</div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <p className="rounded-[22px] bg-surface p-10 text-center text-muted">{empty}</p>
      )}
    </>
  )
}
