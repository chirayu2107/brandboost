export function TrustedBySection() {
  const companies = ["Café Central", "Urban Threads", "Brew & Co", "Style Studio", "Fashion Forward"]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-white/10">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-gray-500 text-sm mb-12">Trusted by builders at</p>
        <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
          {companies.map((company, index) => (
            <div
              key={company}
              className="text-lg font-medium text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
