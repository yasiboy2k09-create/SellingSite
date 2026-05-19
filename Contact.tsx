export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container max-w-3xl">
        <div className="glass rounded-3xl p-10">
          <h2 className="text-5xl font-bold mb-10">
            Let’s build something incredible.
          </h2>

          <form className="grid gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="bg-black border border-white/10 rounded-xl px-5 py-4"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="bg-black border border-white/10 rounded-xl px-5 py-4"
            />

            <textarea
              rows={6}
              placeholder="Tell us about your project"
              className="bg-black border border-white/10 rounded-xl px-5 py-4"
            />

            <button className="bg-white text-black py-4 rounded-xl font-semibold">
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}