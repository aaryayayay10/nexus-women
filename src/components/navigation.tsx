"use client"

import { useState } from "react"
import { Menu, Search, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import CartIcon from "./CartIcon"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen)
    if (!isSearchOpen) {
      setSearchQuery("")
    }
  }

  const suggestions = [
    "Women Empowerment Programs",
    "Professional Services",
    "Government Schemes",
    "Skill Development",
    "Business Opportunities",
    "Mentorship Programs"
  ]

  const filteredSuggestions = suggestions.filter(suggestion =>
    suggestion.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const navLinks = [
    { label: "About us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Women Empowerment", href: "/women-empowerment" },
    { label: "Animal Welfare", href: "#animals" },
    { label: "Startups", href: "#startups" },
    { label: "Contact Us", href: "#contact" },
  ]

  return (
    <nav className="relative z-50">
      <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-[1400px] max-w-[calc(100vw-80px)] h-[90px] rounded-[12px] bg-[#FFFFFF33] backdrop-blur-[19.9px] flex items-center justify-between px-10 py-4 gap-8">

        <Link href="/" className="flex items-center font-bold">
          <Image src="/logo.png" alt="Logo" width={48} height={48} className="h-12 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="relative text-sm font-medium text-white transition hover:text-gray-200 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 rounded-lg hover:bg-white/20" aria-label="Search" onClick={toggleSearch}>
            <Search size={20} className="text-white" />
          </button>
          <CartIcon />
          <button className="rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-2 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-orange-500/50">
            Sign In / Sign Up
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 hover:bg-white/20 md:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} className="text-white" /> : <Menu size={20} className="text-white" />}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {isSearchOpen && (
        <div className="absolute top-[110px] left-1/2 transform -translate-x-1/2 w-[400px] max-w-[calc(100vw-80px)] mt-4 rounded-[12px] bg-[#FFFFFF33] backdrop-blur-[19.9px] px-4 py-3 animate-slide-down-fade-in">
          <div className="flex items-center gap-2">
            <Search size={18} className="text-white" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-white placeholder-white/70 text-sm"
            />
            <button className="rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:shadow-lg hover:shadow-orange-500/50">
              Search
            </button>
          </div>

          {/* Suggestions */}
          {searchQuery && filteredSuggestions.length > 0 && (
            <div className="mt-2 bg-white/10 backdrop-blur-sm rounded-lg p-2 max-h-40 overflow-y-auto">
              {filteredSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="px-3 py-2 text-sm text-white hover:bg-white/20 rounded cursor-pointer transition-colors"
                  onClick={() => setSearchQuery(suggestion)}
                >
                  {suggestion}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {isOpen && (
        <div className="absolute top-[110px] left-1/2 transform -translate-x-1/2 w-[1400px] max-w-[calc(100vw-80px)] mt-4 flex flex-col gap-2 rounded-[12px] bg-[#FFFFFF33] backdrop-blur-[19.9px] px-6 py-4 md:hidden">

          <div className="flex justify-center mb-4">
            <button className="p-2 rounded-lg hover:bg-white/20" aria-label="Search" onClick={toggleSearch}>
              <Search size={20} className="text-white" />
            </button>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="py-2 text-sm font-medium text-white transition hover:text-gray-200"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
