import Link from "next/link";

const CTA = () => {
  return (
    <section id="contact" className="py-16 md:py-24 px-safe-left px-safe-right bg-gradient-to-br from-foreground to-primary/20">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-3">
          <p className="text-primary text-sm font-semibold uppercase tracking-wide">
            Ready to Get Started?
          </p>
          <h2 className="font-serif font-bold text-3xl md:text-5xl text-white">
            Let&apos;s Transform Your Vision Into Reality
          </h2>
        </div>

        <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto text-pretty">
          Whether you need a custom web application, AI integration, or a complete digital transformation, our team is ready to help you achieve your goals.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link
            href="mailto:contact@alimbrary.com"
            className="bg-accent text-foreground px-8 py-3.5 rounded-lg hover:opacity-90 transition-opacity font-semibold"
          >
            Send us an Email
          </Link>
          <Link
            href="https://calendly.com/alimbrary"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white text-white px-8 py-3.5 rounded-lg hover:bg-white hover:text-foreground transition-colors font-semibold"
          >
            Schedule a Call
          </Link>
        </div>

        <p className="text-sm text-white/60 pt-4">
          Response time: 24 hours • Free consultation • No obligation
        </p>
      </div>
    </section>
  );
};

export default CTA;
