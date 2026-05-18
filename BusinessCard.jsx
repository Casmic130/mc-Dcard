export default function BusinessCard() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-yellow-500 bg-gradient-to-b from-black to-zinc-900 text-white">
        <div className="p-8 text-center border-b border-yellow-500/30">
          <div className="text-5xl font-bold tracking-wider text-yellow-400 mb-2">
            MC
          </div>
          <h1 className="text-3xl font-bold">MC Property Solutions</h1>
          <p className="text-yellow-400 mt-2 text-lg">Miguel Castro</p>
          <p className="text-zinc-300">General Manager</p>
        </div>

        <div className="p-6 space-y-4">
          <a
            href="tel:9132834002"
            className="block w-full bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-4 rounded-2xl text-center transition"
          >
            📞 Call Now
          </a>

          <a
            href="mailto:mcpropertysolutions.ks@gmail.com"
            className="block w-full bg-zinc-800 hover:bg-zinc-700 py-4 rounded-2xl text-center transition"
          >
            📧 Send Email
          </a>

          <a
            href="https://mcpropertysolutions.vercel.app/"
            target="_blank"
            className="block w-full bg-zinc-800 hover:bg-zinc-700 py-4 rounded-2xl text-center transition"
          >
            🌐 Visit Website
          </a>

          <a
            href="https://mcpropertysolutions.vercel.app/"
            target="_blank"
            className="block w-full bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-4 rounded-2xl text-center transition"
          >
            📝 Request a Quote
          </a>

          <a
            href="/Miguel_Castro_Contact.vcf"
            className="block w-full bg-zinc-800 hover:bg-zinc-700 py-4 rounded-2xl text-center transition"
          >
            💾 Save Contact
          </a>
        </div>

        <div className="p-6 border-t border-yellow-500/20 text-center">
          <div className="bg-white p-4 rounded-2xl inline-block">
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://mcpropertysolutions.vercel.app/"
              alt="QR"
              className="w-40 h-40"
            />
          </div>

          <p className="text-zinc-400 mt-4 text-sm">
            Scan to request a quote
          </p>
        </div>
      </div>
    </div>
  )
}
