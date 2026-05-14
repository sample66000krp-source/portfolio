const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Discovery & Strategy",
      description: "We analyze your business goals, target audience, and competitive landscape to develop a comprehensive strategy.",
    },
    {
      number: "02",
      title: "Design & Planning",
      description: "Create detailed wireframes, prototypes, and technical specifications tailored to your unique requirements.",
    },
    {
      number: "03",
      title: "Development & Build",
      description: "Build your solution with clean, maintainable code using industry best practices and modern technologies.",
    },
    {
      number: "04",
      title: "Testing & QA",
      description: "Rigorous testing across devices and browsers ensures reliability, performance, and security compliance.",
    },
    {
      number: "05",
      title: "Launch & Deploy",
      description: "Seamless deployment to production with monitoring, analytics setup, and performance optimization.",
    },
    {
      number: "06",
      title: "Support & Growth",
      description: "Ongoing maintenance, updates, and optimization to ensure your solution continues to deliver value.",
    },
  ];

  return (
    <section id="process" className="py-16 md:py-24 px-safe-left px-safe-right bg-white/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="space-y-3 mb-16 md:mb-20 text-center">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide">
            Our Workflow
          </p>
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground">
            How We Work
          </h2>
        </div>

        {/* Process Steps */}
        <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-24 left-[calc(100%+16px)] w-16 h-1 bg-gradient-to-r from-primary/50 to-transparent" />
              )}

              {/* Card */}
              <div className="space-y-4">
                <div className="flex items-baseline gap-4">
                  <span className="font-serif font-bold text-5xl text-primary/20">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {(index + 1).toString().padStart(2, "0")}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-neutral leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
