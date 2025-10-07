"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const dishes = [
    {
      name: "Bibimbap",
      desc: "A wholesome rice bowl with fresh vegetables, beef, and spicy gochujang sauce.",
      img: "/korean-bibimbap-rice-bowl-with-colorful-vegetables.jpg",
    },
    {
      name: "Korean BBQ",
      desc: "Premium grilled meats served with traditional banchan and dipping sauces.",
      img: "/korean-bbq-grilled-meat-on-table-grill.jpg",
    },
    {
      name: "Kimchi Jjigae",
      desc: "Traditional spicy kimchi stew, simmered to perfection in a stone pot.",
      img: "/korean-kimchi-stew-in-stone-pot.jpg",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % dishes.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [dishes.length])

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-stone-900 via-green-900 to-stone-950 overflow-hidden">
      {/* Traditional Korean patterns overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-5 w-20 h-20">
          <svg viewBox="0 0 100 100" className="w-full h-full text-green-400 animate-pulse">
            <pattern id="dancheong1" patternUnits="userSpaceOnUse" width="20" height="20">
              <rect width="20" height="20" fill="currentColor" opacity="0.3" />
              <circle cx="10" cy="10" r="3" fill="#f59e0b" opacity="0.8" />
            </pattern>
            <rect width="100" height="100" fill="url(#dancheong1)" />
          </svg>
        </div>

        <div className="absolute top-1/4 right-10 w-32 h-16 opacity-15">
          <svg viewBox="0 0 120 60" className="w-full h-full text-amber-400">
            <path
              d="M10,30 Q20,10 40,30 Q60,10 80,30 Q100,10 110,30 Q100,50 80,30 Q60,50 40,30 Q20,50 10,30 Z"
              fill="currentColor"
              className="animate-pulse"
            />
          </svg>
        </div>

        <div
          className="absolute bottom-1/4 left-10 w-24 h-24 opacity-20 animate-spin"
          style={{ animationDuration: "20s" }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#22c55e" strokeWidth="2" opacity="0.6" />
            <path
              d="M50,5 A45,45 0 0,1 50,95 A22.5,22.5 0 0,1 50,50 A22.5,22.5 0 0,0 50,5 Z"
              fill="#dc2626"
              opacity="0.4"
            />
            <path
              d="M50,95 A45,45 0 0,1 50,5 A22.5,22.5 0 0,1 50,50 A22.5,22.5 0 0,0 50,95 Z"
              fill="#1e40af"
              opacity="0.4"
            />
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left side - Text content */}
            <div className="flex-1 text-center lg:text-left text-white">
              {/* Logo */}
              <div className="mb-8 flex justify-center lg:justify-start">
                <Image
                  src="/images/bonga-logo.jpg"
                  alt="BONGA Restaurant Logo"
                  width={280}
                  height={200}
                  className="drop-shadow-2xl"
                  priority
                />
              </div>

              <p className="text-xl md:text-2xl lg:text-3xl font-light text-stone-200 mb-8">
                "Where Tradition Meets Authentic Taste"
              </p>

              <p className="text-base md:text-lg lg:text-xl mb-8 text-stone-300 italic leading-relaxed">
                Experience the essence of Korean culinary heritage, crafted with passion and served with the warmth of
                traditional hospitality
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-green-700 to-green-600 hover:from-green-800 hover:to-green-700 text-lg px-8 py-6 shadow-xl text-white border-0"
                >
                  <Link href="/menu">Explore Our Menu</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6 border-2 border-stone-200 text-stone-100 hover:bg-stone-100 hover:text-stone-900 bg-transparent"
                >
                  <Link href="/contact">Make Reservation</Link>
                </Button>
              </div>
            </div>

            {/* Right side - 3D Carousel */}
            <div className="flex-1 flex flex-col items-center">
              <div className="relative w-80 h-96 mx-auto mb-8" style={{ perspective: "1000px" }}>
                {dishes.map((dish, i) => {
                  const offset = i - currentSlide
                  const isActive = offset === 0
                  const isNext = offset === 1 || offset === -(dishes.length - 1)
                  const isPrev = offset === -1 || offset === dishes.length - 1

                  return (
                    <div
                      key={i}
                      className={`absolute inset-0 transition-all duration-700 ease-in-out transform-gpu ${
                        isActive
                          ? "z-30 scale-100 opacity-100 translate-x-0"
                          : isNext
                            ? "z-20 scale-75 opacity-60 translate-x-24"
                            : isPrev
                              ? "z-20 scale-75 opacity-60 -translate-x-24"
                              : "z-10 scale-50 opacity-20 translate-x-0"
                      }`}
                      style={{
                        transform: `
                          translateX(${offset * 100}px) 
                          rotateY(${offset * 45}deg) 
                          scale(${isActive ? 1 : 0.75})
                          translateZ(${isActive ? 0 : -100}px)
                        `,
                      }}
                    >
                      <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 shadow-2xl h-full">
                        <div className="relative h-64 overflow-hidden">
                          <img
                            src={dish.img || "/placeholder.svg"}
                            alt={dish.name}
                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        </div>
                        <div className="p-6 text-left">
                          <h3 className="text-2xl font-semibold mb-3 text-amber-400">{dish.name}</h3>
                          <p className="text-stone-200 text-sm leading-relaxed">{dish.desc}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Carousel indicators */}
              <div className="flex justify-center gap-2">
                {dishes.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlide(i)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      i === currentSlide ? "bg-amber-400 scale-125" : "bg-white/30 hover:bg-white/50"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
