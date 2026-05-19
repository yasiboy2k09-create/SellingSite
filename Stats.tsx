export default function Stats() {
  return (
    <section className="section">
      <div className="container grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <h2 className="text-5xl font-bold">250+</h2>
          <p className="text-zinc-500 mt-2">Projects</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold">98%</h2>
          <p className="text-zinc-500 mt-2">Client Satisfaction</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold">12M+</h2>
          <p className="text-zinc-500 mt-2">Ad Impressions</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold">8 Years</h2>
          <p className="text-zinc-500 mt-2">Experience</p>
        </div>
      </div>
    </section>
  );
}