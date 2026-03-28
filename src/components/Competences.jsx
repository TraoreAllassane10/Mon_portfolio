
const Competences = ({TOOLS}) => {
  return (
    <section id="skills" className="py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display font-black text-[clamp(28px,4vw,44px)]">
              Mes <span className="text-[#00e5c8]">Compétances</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TOOLS.map((tool) => (
              <div
                key={tool.label}
                className="card-hover bg-[#111820] border border-white/[0.07] rounded-[10px] p-7"
              >
                <div className="flex items-center gap-2.5 mb-5">
                  <span className="text-[#00e5c8]">{tool.icon}</span>
                  <span className="font-display text-[11px] font-bold tracking-[.12em] uppercase text-[#8a97a8]">
                    {tool.label}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tool.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#00e5c8]/10 border border-[#00e5c8]/25 rounded-full text-[#00e5c8] text-[11px] font-medium tracking-wide uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Competences
