import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Button } from './Button'

const BANNERS = [
  {
    title: 'Christmas Mega Sale',
    subtitle: 'Up to 60–80% off · Shop your wishlist',
    cta: 'Shop now',
    tab: 'sale' as const,
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=80',
  },
]

const TILES = [
  {
    title: 'Occasion Wear',
    subtitle: 'Weddings, parties, dinners',
    tab: 'women' as const,
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80',
  },
  {
    title: 'Going Out',
    subtitle: 'Nights out & concerts',
    tab: 'women' as const,
    image:
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
  },
  {
    title: 'Travel Mode',
    subtitle: 'Last-minute travel fits',
    tab: 'men' as const,
    image:
      'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800&q=80',
  },
]

export function Hero() {
  const navigate = useNavigate()
  const banner = BANNERS[0]

  return (
    <section className="bg-white">
      {/* Mega sale banner — quickeee.com style */}
      <div className="relative overflow-hidden">
        <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-[420px]">
          <img
            src={banner.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />
          <div className="page-shell relative flex h-full min-h-[280px] flex-col justify-end py-10 sm:min-h-[360px] lg:min-h-[420px]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-xl"
            >
              <p className="inline-flex rounded-full bg-q-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-q-black">
                Fashion. Now.
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {banner.title}
              </h1>
              <p className="mt-2 text-base text-white/80 sm:text-lg">
                {banner.subtitle}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button
                  variant="accent"
                  size="lg"
                  onClick={() => {
                    navigate(`/?tab=${banner.tab}`)
                    requestAnimationFrame(() => {
                      document
                        .getElementById('catalogue')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    })
                  }}
                >
                  {banner.cta}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-q-black"
                  onClick={() => navigate('/coupons')}
                >
                  View coupons
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mood tiles */}
      <div className="page-shell grid gap-3 py-5 sm:grid-cols-3 sm:py-6">
        {TILES.map((tile, i) => (
          <motion.button
            key={tile.title}
            type="button"
            onClick={() => {
              navigate(`/?tab=${tile.tab}`)
              requestAnimationFrame(() => {
                document
                  .getElementById('catalogue')
                  ?.scrollIntoView({ behavior: 'smooth' })
              })
            }}
            className="relative aspect-[16/9] overflow-hidden rounded-xl text-left sm:aspect-[5/3]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
          >
            <img
              src={tile.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
              <p className="font-display text-sm font-semibold text-q-accent sm:text-base">
                {tile.title}
              </p>
              <p className="mt-0.5 text-xs text-white/80">{tile.subtitle}</p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-white">
                Shop now
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  )
}
