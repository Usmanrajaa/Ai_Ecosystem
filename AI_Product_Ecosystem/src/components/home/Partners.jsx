import partnersData from '@data/partners.json';

export default function Partners() {
  return (
    <section className="py-20 bg-gradient-to-br from-white via-amber-50 to-yellow-100 border-ai-primary/20">
      <div className="container mx-auto px-6">
        <p className="text-center text-black mb-8">Trusted by leading AI institutions and companies</p>
        <div className="flex flex-wrap justify-center items-center gap-12">
          {partnersData.map((partner) => (
            <a
              key={partner.name}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="grayscale hover:grayscale-0 transition duration-300"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-12 w-auto opacity-70 hover:opacity-100 transition"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}