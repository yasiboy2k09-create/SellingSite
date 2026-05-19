export default function About() {
  return (
    <section id="about" className="section">
      <div className="container grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-zinc-500 uppercase tracking-[0.2em]">
            About Us
          </p>

          <h2 className="text-5xl font-bold mt-4 leading-tight">
            We create digital experiences that convert.
          </h2>
        </div>

        <p className="text-zinc-400 leading-relaxed text-lg">
          KVS Marketing combines branding, SEO, paid advertising,
          and cinematic web experiences to help modern companies
          dominate their market online.
        </p>
      </div>
    </section>
  );
}