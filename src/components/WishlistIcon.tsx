'use client'

import { Heart } from 'lucide-react'
import { useAppSelector } from '../hooks/useAppSelector'
import Link from 'next/link'

export default function WishlistIcon() {
  const totalItems = useAppSelector((state) => state.wishlist.totalItems)

  return (
    <Link href="/wishlist" className="relative p-2 rounded-lg hover:bg-white/20 dark:hover:bg-black/20 transition-colors">
      <Heart size={20} className="text-white dark:text-black" />
      {totalItems > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </Link>
  )
}
