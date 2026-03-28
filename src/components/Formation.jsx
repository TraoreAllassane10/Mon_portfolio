import React from 'react'

const Formation = () => {
  return (
    <section id="formation" className="py-24 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-black text-[clamp(28px,4vw,44px)]">
              Parcours & <span className="text-[#00e5c8]">Formation</span>
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative pl-12">
            {/* vertical line */}
            <div className="absolute left-4 top-2 bottom-2 w-px bg-white/[0.07]" />

            {/* Item 1 */}
            <div className="relative mb-12">
              <div className="absolute -left-8 top-0 w-8 h-8 rounded-full bg-[#00e5c8]/10 border-2 border-[#00e5c8] flex items-center justify-center text-[#00e5c8]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="w-3.5 h-3.5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <p className="text-[#00e5c8] text-[11px] font-bold tracking-widest uppercase mb-1.5">
                2023 - 2024
              </p>
              <h3 className="font-display font-bold text-[19px] mb-2">
                Licence profession en developpement web et mobile (Admissible)
              </h3>

              <span className="px-3 py-1 bg-[#00e5c8]/10 border border-[#00e5c8]/25 rounded-full text-[#00e5c8] text-[11px] tracking-wide uppercase font-medium">
                INEC DALOA
              </span>
            </div>

            {/* Item 2 */}
            <div className="relative mb-12">
              <div className="absolute -left-8 top-0 w-8 h-8 rounded-full bg-[#00e5c8]/10 border-2 border-[#00e5c8] flex items-center justify-center text-[#00e5c8]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="w-3.5 h-3.5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <p className="text-[#00e5c8] text-[11px] font-bold tracking-widest uppercase mb-1.5">
                2021 - 2022
              </p>
              <h3 className="font-display font-bold text-[19px] mb-2">
                Brevet de Technicien Superieur (BTS)
              </h3>

              <span className="px-3 py-1 bg-[#00e5c8]/10 border border-[#00e5c8]/25 rounded-full text-[#00e5c8] text-[11px] tracking-wide uppercase font-medium">
                CEPTMER
              </span>
            </div>

            {/* Item 3 */}
            <div className="relative mb-12">
              <div className="absolute -left-8 top-0 w-8 h-8 rounded-full bg-[#00e5c8]/10 border-2 border-[#00e5c8] flex items-center justify-center text-[#00e5c8]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="w-3.5 h-3.5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <p className="text-[#00e5c8] text-[11px] font-bold tracking-widest uppercase mb-1.5">
                2020
              </p>
              <h3 className="font-display font-bold text-[19px] mb-2">
                Baccalauréat Serie D
              </h3>

              <span className="px-3 py-1 bg-[#00e5c8]/10 border border-[#00e5c8]/25 rounded-full text-[#00e5c8] text-[11px] tracking-wide uppercase font-medium">
                College moderne Toure Nassanaba de Daloa
              </span>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Formation
