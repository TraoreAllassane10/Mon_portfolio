import React from 'react'

const Contact = () => {
  return (
   <section
        id="contact"
        className="py-24 px-6 md:px-12 bg-[#111820] relative overflow-hidden"
      >
        <div className="absolute -bottom-40 -right-40 w-125 h-125 rounded-full bg-[#00e5c8]/4 blur-[100px] pointer-events-none" />

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start relative z-10">
          {/* Left */}
          <div>
            <h2 className="font-display font-black text-[clamp(32px,5vw,56px)] leading-[1.1] mb-6">
              Mes Contacts
            </h2>

            <div className="space-y-4">
              {[
                {
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      className="w-4 h-4"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  ),
                  label: "Email",
                  value: "traoreallassane2255@gmail.com",
                },
                {
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      className="w-4 h-4"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                  ),
                  label: "Github",
                  value: "https://github.com/TraoreAllassane10",
                },
                {
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      className="w-4 h-4"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ),
                  label: "LinkedIn",
                  value:
                    "https://www.linkedin.com/in/traore-allassane-535953371/",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-[#00e5c8]/10 border border-[#00e5c8]/20 flex items-center justify-center text-[#00e5c8]">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8a97a8]">
                      {item.label}
                    </p>
                    <p className="text-[14px] text-[#e8edf3]">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="space-y-4">
            {[
              { label: "Nom complet", placeholder: "Votre Nom", type: "text" },
              {
                label: "Email",
                placeholder: "info@company.com",
                type: "email",
              },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-[11px] font-semibold uppercase tracking-widest text-[#8a97a8] mb-2">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  className="w-full bg-[#141c26] border border-white/[0.07] rounded-[7px] px-4 py-3 text-[14px] text-[#e8edf3] transition-colors"
                />
              </div>
            ))}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-widest text-[#8a97a8] mb-2">
                Message
              </label>
              <textarea
                placeholder="Rediger votre message"
                rows={5}
                className="w-full bg-[#141c26] border border-white/[0.07] rounded-[7px] px-4 py-3 text-[14px] text-[#e8edf3] resize-none transition-colors"
              />
            </div>
            <button className="w-full py-3.5 bg-[#00e5c8] text-[#0b0f14] font-display font-bold text-[12px] tracking-widest uppercase rounded-[7px] hover:bg-[#00ffdf] hover:shadow-[0_0_28px_rgba(0,229,200,0.3)] transition-all">
              Envoyer le message
            </button>
          </div>
        </div>
      </section>

  )
}

export default Contact
