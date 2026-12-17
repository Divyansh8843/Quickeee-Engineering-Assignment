import { motion } from 'motion/react'
import { Check } from 'lucide-react'

export function SuccessAnimation() {
  return (
    <div className="flex flex-col items-center" aria-hidden>
      <motion.div
        className="relative flex h-20 w-20 items-center justify-center rounded-full bg-q-accent text-q-black shadow-soft"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      >
        <motion.div
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          <Check className="h-10 w-10" strokeWidth={2.5} />
        </motion.div>
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-q-accent"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 1.45, opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      </motion.div>
    </div>
  )
}
