'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { stockQuotes, type StockQuote } from '@/lib/data'

function TickerItem({ quote }: { quote: StockQuote }) {
  const isPositive = quote.changePercent >= 0

  return (
    <div className="flex items-center gap-3 px-4 py-2">
      <div className="text-left">
        <div className="text-xs text-white/50 font-medium tracking-wide">
          {quote.exchange}: {quote.symbol}
        </div>
        <div className="text-white font-bold text-lg leading-none">
          {quote.currency} {quote.marketPrice.toFixed(2)}
        </div>
      </div>
      <div
        className={`flex items-center gap-1 text-sm font-semibold ${
          isPositive ? 'text-emerald-400' : 'text-red-400'
        }`}
      >
        {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        {isPositive ? '+' : ''}{quote.changePercent.toFixed(2)}%
      </div>
    </div>
  )
}

export default function StockTicker() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stockQuotes.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-end">
      {/* Desktop: show all quotes */}
      <div className="hidden md:flex flex-row gap-2">
        {stockQuotes.map((quote) => (
          <div
            key={`${quote.exchange}-${quote.symbol}`}
            className="bg-black/40 backdrop-blur-md border border-white/10 rounded-md"
          >
            <TickerItem quote={quote} />
          </div>
        ))}
      </div>

      {/* Mobile: rotating single quote */}
      <div className="md:hidden bg-black/40 backdrop-blur-md border border-white/10 rounded-md overflow-hidden">
        {stockQuotes.map((quote, i) => (
          <div
            key={`${quote.exchange}-${quote.symbol}`}
            className={`transition-all duration-500 ${
              i === activeIndex ? 'opacity-100' : 'opacity-0 absolute'
            }`}
          >
            {i === activeIndex && <TickerItem quote={quote} />}
          </div>
        ))}
        {/* Dot indicators */}
        <div className="flex justify-center gap-1 pb-2">
          {stockQuotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                i === activeIndex ? 'bg-brand-green' : 'bg-white/30'
              }`}
              aria-label={`Show quote ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
