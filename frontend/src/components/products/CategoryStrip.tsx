import type { ProductCategory } from '../../types/product'

const CATEGORIES: {
  label: string
  category: ProductCategory | null
  image: string
}[] = [
  {
    label: 'Dresses',
    category: 'Women',
    image:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80',
  },
  {
    label: 'Ethnic Wear',
    category: 'Ethnic',
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80',
  },
  {
    label: 'Jewellery',
    category: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80',
  },
  {
    label: 'Perfumes',
    category: 'Beauty',
    image:
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&q=80',
  },
  {
    label: 'Bottom Wear',
    category: 'Men',
    image:
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&q=80',
  },
  {
    label: 'Shirts',
    category: 'Men',
    image:
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=80',
  },
  {
    label: 'Tops',
    category: 'Women',
    image:
      'https://images.unsplash.com/photo-1485230405346-71acb9518d9c?w=400&q=80',
  },
  {
    label: 'Footwear',
    category: 'Footwear',
    image:
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&q=80',
  },
]

interface CategoryStripProps {
  active: ProductCategory[]
  onSelect: (category: ProductCategory) => void
}

export function CategoryStrip({ active, onSelect }: CategoryStripProps) {
  return (
    <section className="page-shell py-8" aria-labelledby="shop-by-category">
      <h2
        id="shop-by-category"
        className="font-display text-lg font-semibold uppercase tracking-wide text-q-black sm:text-xl"
      >
        Shop by category
      </h2>
      <div className="mt-5 flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
        {CATEGORIES.map((item) => {
          const isActive =
            item.category !== null && active.includes(item.category)
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => item.category && onSelect(item.category)}
              className="group w-[88px] shrink-0 text-center sm:w-[100px]"
            >
              <span
                className={[
                  'mx-auto flex h-[72px] w-[72px] items-center justify-center overflow-hidden rounded-full border-2 bg-q-soft transition-all sm:h-[88px] sm:w-[88px]',
                  isActive
                    ? 'border-q-accent ring-2 ring-q-accent/40'
                    : 'border-transparent group-hover:border-q-line',
                ].join(' ')}
              >
                <img
                  src={item.image}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </span>
              <span className="mt-2 block text-xs font-semibold text-q-ink sm:text-sm">
                {item.label}
              </span>
              <span className="mt-0.5 block text-[10px] font-medium text-q-muted">
                Shop Now
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
