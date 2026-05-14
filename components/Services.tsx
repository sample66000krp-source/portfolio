const Services = () => {
  const services = [
    {
      id: 1,
      title: "Custom Web Development",
      description: "Scalable, high-performance web applications tailored to your business needs using modern frameworks and best practices.",
      icon: "🚀",
    },
    {
      id: 2,
      title: "System Architecture",
      description: "Robust backend systems and infrastructure designed for reliability, scalability, and seamless integration with your existing tools.",
      icon: "⚙️",
    },
    {
      id: 3,
      title: "UI/UX Design",
      description: "Intuitive and beautiful user interfaces that engage users and drive conversions through thoughtful design and user research.",
      icon: "✨",
    },
    {
      id: 4,
      title: "AI Integration",
      description: "Intelligent chatbots, automation, and AI-powered features that enhance user experience and streamline business processes.",
      icon: "🤖",
    },
    {
      id: 5,
      title: "Digital Branding",
      description: "Complete brand identity development including logos, color systems, typography, and design guidelines for consistency.",
      icon: "🎨",
    },
    {
      id: 6,
      title: "Performance Optimization",
      description: "Speed and efficiency improvements through code optimization, caching strategies, and infrastructure optimization.",
      icon: "⚡",
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24 px-safe-left px-safe-right bg-white/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="space-y-3 mb-12 md:mb-16 text-center">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide">
            Our Expertise
          </p>
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground">
            Services We Offer
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group p-6 md:p-8 rounded-xl border border-border-light hover:border-primary/30 hover:shadow-lg transition-all duration-300 bg-white hover:bg-white/80"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="font-semibold text-xl text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-neutral leading-relaxed">
                {service.description}
              </p>
              <div className="mt-4 h-1 w-12 bg-gradient-to-r from-primary to-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
