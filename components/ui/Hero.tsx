"use client"
import React from "react"

export default function Hero() {
  return (
    <section className="py-10 mb-10 md:mb-16">
      <div className="wrapper">
        <div className="bg-[#F4E9D8] rounded-2xl p-8 md:p-12 flex items-center gap-8 shadow-sm">
          {/* Left column */}
          <div className="flex-1 min-w-[260px]">
            <h2 className="text-3xl md:text-4xl font-semibold text-[#2b2b2b]">Your Library</h2>
            <p className="mt-3 text-neutral-700 max-w-xl">Convert your books into interactive AI conversations. Listen, learn, and discuss your favorite reads.</p>
            <div className="mt-6">
              <button className="inline-flex items-center gap-2 bg-white text-gray-800 px-4 py-2 rounded-md shadow-sm hover:opacity-95">+ Add new book</button>
            </div>
          </div>

          {/* Center illustration */}
          <div className="flex-1 flex justify-center">
            <div className="w-[280px] h-[180px]">
              {/* Inline SVG of vintage books and globe */}
              <svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <defs>
                  <linearGradient id="g1" x1="0" x2="1">
                    <stop offset="0%" stopColor="#b58b5a" />
                    <stop offset="100%" stopColor="#8f6b3f" />
                  </linearGradient>
                </defs>
                {/* books stack */}
                <g transform="translate(30,40)">
                  <rect x="0" y="60" width="160" height="18" rx="3" fill="#6b4e37" />
                  <rect x="8" y="44" width="144" height="18" rx="3" fill="#8b5a33" />
                  <rect x="20" y="28" width="120" height="18" rx="3" fill="#c28f5a" />
                  <rect x="36" y="12" width="88" height="18" rx="3" fill="#e9d7c1" />
                  {/* book details */}
                  <rect x="24" y="28" width="6" height="18" fill="#a06534" />
                </g>
                {/* globe */}
                <g transform="translate(200,30)">
                  <circle cx="0" cy="40" r="34" fill="#c9b78f" stroke="#8b6f4b" strokeWidth="3" />
                  <ellipse cx="0" cy="40" rx="34" ry="10" fill="#e9dcc3" opacity="0.6" />
                  <path d="M-10 10 C 5 5, 15 20, 10 30" stroke="#8b6f4b" strokeWidth="2" fill="none" />
                  <path d="M0 -10 L0 90" stroke="#8b6f4b" strokeWidth="2" opacity="0.6" />
                </g>
              </svg>
            </div>
          </div>

          {/* Right small white card */}
          <div className="w-40 bg-white rounded-xl p-4 shadow-md">
            <ol className="flex flex-col gap-3">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-semibold p-2">1</div>
                <div className="text-sm text-neutral-700">Upload PDF<br/><span className="text-xs text-neutral-500">Add your book file</span></div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-semibold">2</div>
                <div className="text-sm text-neutral-700">AI Processing<br/><span className="text-xs text-neutral-500">We analyze the content</span></div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-semibold">3</div>
                <div className="text-sm text-neutral-700">Voice Chat<br/><span className="text-xs text-neutral-500">Discuss with AI</span></div>
              </li>
            </ol>
          </div>
        </div>
      </div>

      
    </section>
  )
}
