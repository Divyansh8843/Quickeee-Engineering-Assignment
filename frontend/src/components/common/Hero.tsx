import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Button } from './Button'

const TILES = [
  {
    title: 'Active Energy',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80',
  },
  {
    title: 'Bling Bar',
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&q=80',
  },
  {
    title: 'Ethnic Essentials',
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=80',
  },
]

export function Hero() {
  const navigate = useNavigate()

  return (
    <section className="relative overflow-hidden bg-q-black text-white">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" aria-hidden />

      <div className="page-shell relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <p className="inline-flex items-center rounded-full bg-q-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-q-black">
            Fashion. Now.
          </p>
          <h1 className="mt-4 font-display text-display-md font-bold tracking-tight text-white sm:text-display-lg lg:text-display-xl">
            Quickeee
          </h1>
          <p className="mt-3 max-w-md text-base text-white/80 sm:text-lg">
            Fashion delivered fast. Shop the brands you love, try at home, and
            keep only what fits — from listing to payment in one smooth flow.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="accent" size="lg" onClick={() => {
              document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              Shop now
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
          <p className="mt-5 text-sm text-white/60">
            Delivery in ~60 mins · Visa · Mastercard · RuPay · UPI
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-3 gap-2 sm:gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {TILES.map((tile) => (
            <article
              key={tile.title}
              className="relative aspect-[3/4] overflow-hidden rounded-xl"
            >
              <img
                src={tile.image}
                alt={tile.title}
                className="h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <p className="absolute inset-x-0 bottom-3 text-center text-[11px] font-semibold text-q-accent sm:text-xs">
                {tile.title}
              </p>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
