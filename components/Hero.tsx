import Link from "next/link";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="pt-16 md:pt-24 pb-12 md:pb-20 px-safe-left px-safe-right">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-primary font-semibold text-sm uppercase tracking-wide">
                Welcome to Alimbrary
              </p>
              <h1 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl text-foreground text-balance">
                Craft Intelligent Digital Experiences
              </h1>
            </div>
            <p className="text-neutral text-lg md:text-xl leading-relaxed text-pretty max-w-lg">
              We transform business challenges into elegant digital solutions using cutting-edge web development, custom systems architecture, and AI-powered innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="#contact"
                className="bg-primary text-white px-8 py-3.5 rounded-lg hover:bg-primary-dark transition-colors font-semibold text-center"
              >
                Start Your Project
              </Link>
              <Link
                href="#portfolio"
                className="border-2 border-primary text-primary px-8 py-3.5 rounded-lg hover:bg-primary hover:text-white transition-colors font-semibold text-center"
              >
                View Our Work
              </Link>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 md:h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl" />
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Alimbrary-logo-round-NfQsf0BNS6SbOcBCyso4jHTvWYR2NJ.png"
              alt="Alimbrary Logo"
              width={320}
              height={320}
              className="relative z-10 drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
