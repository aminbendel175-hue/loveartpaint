export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 -z-20 overflow-hidden bg-black">

        <div className="absolute top-[-20%] left-[-20%] w-[400px] sm:w-[700px] h-[400px] sm:h-[700px] bg-purple-700/30 rounded-full blur-[120px] animate-blob" />

        <div className="absolute bottom-[-20%] right-[-20%] w-[400px] sm:w-[700px] h-[400px] sm:h-[700px] bg-pink-600/20 rounded-full blur-[120px] animate-blob animation-delay-2000" />

        <div className="absolute top-[30%] left-[40%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-blue-600/20 rounded-full blur-[120px] animate-blob animation-delay-4000" />

      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 -z-10" />

      {/* Content */}
      <div className="relative z-10 px-6 max-w-5xl mx-auto">

        <h1
          className="
          text-white
          text-4xl
          sm:text-5xl
          md:text-6xl
          lg:text-7xl
          font-bold
          leading-[1.1]
          mb-6
          "
        >
          WELCOME HOME
        </h1>

        <p
          className="
          text-white/80
          italic
          font-light
          text-lg
          sm:text-xl
          md:text-2xl
          leading-relaxed
          max-w-2xl
          mx-auto
          mb-10
          "
        >
          WHAT WORDS CANNOT EXPRESS,
          <br />
          ART REVEALS
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

          <a
            href="#gallery"
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition"
          >
            Explore Gallery
          </a>

          <a
            href="#shop"
            className="w-full sm:w-auto px-8 py-3 rounded-full border border-white/40 text-white hover:bg-white/10 transition"
          >
            Shop Now
          </a>

        </div>

      </div>
    </section>
  );
}