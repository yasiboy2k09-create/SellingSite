export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container">
        <h2 className="text-5xl font-bold mb-16 text-center">
          Pricing Plans
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {["Starter", "Growth", "Enterprise"].map((plan, i) => (
            <div
              key={i}
              className="glass rounded-3xl p-10 text-center"
            >
              <h3 className="text-3xl font-bold mb-6">
                {plan}
              </h3>

              <p className="text-5xl font-bold mb-6">
                ${i === 0 ? "999" : i === 1 ? "2499" : "5999"}
              </p>

              <button className="bg-white text-black px-6 py-3 rounded-full font-medium">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}