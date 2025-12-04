"use client"

import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import { RootState } from '@/lib/store'

export default function CartIcon() {
  const { totalItems } = useSelector((state: RootState) => state.cart)

  return (
    <Link href="/cart" className="relative">
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative p-2 rounded-lg hover:bg-white/20 transition-colors"
      >
        <ShoppingCart size={20} className="text-white" />

        {totalItems > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
          >
            {totalItems > 99 ? '99+' : totalItems}
          </motion.div>
        )}

        {totalItems > 0 && (
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [1, 0.5, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 rounded-lg bg-white/20"
          />
        )}
      </motion.div>
    </Link>
  )
}
