import Link from "next/link";

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: "Enterprise SaaS Platform",
      description: "Built a scalable SaaS application for project management with real-time collaboration features and advanced analytics.",
      category: "Web Development",
      tags: ["Next.js", "TypeScript", "PostgreSQL"],
      color: "from-primary/20 to-primary/5",
    },
    {
      id: 2,
      title: "E-Commerce Transformation",
      description: "Complete redesign and optimization of e-commerce platform, resulting in 45% increase in conversion rates.",
      category: "Full Stack",
      tags: ["React", "Node.js", "AWS"],
      color: "from-accent/20 to-accent/5",
    },
    {
      id: 3,
      title: "AI-Powered Analytics Dashboard",
      description: "Developed an intelligent dashboard with machine learning insights for real-time business intelligence.",
      category: "AI & Data",
      tags: ["Python", "AI/ML", "Data Visualization"],
      color: "from-primary/20 to-accent/20",
    },
  ];

  return (
    <section id="portfolio" className="py-16 md:py-24 px-safe-left px-safe-right">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="space-y-3 mb-12 md:mb-16 text-center">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide">
            Recent Work
          </p>
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground">
            Featured Projects
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group cursor-pointer rounded-xl overflow-hidden border border-border-light hover:border-primary/50 transition-all duration-300"
            >
              {/* Image Placeholder */}
              <div
                className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}
              >
                <div className="text-center">
                  <div className="text-4xl mb-2">→</div>
                  <p className="text-sm text-neutral">Case Study</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-7 bg-white">
                <p className="text-primary text-xs font-semibold uppercase tracking-wide mb-2">
                  {project.category}
                </p>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-neutral text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects */}
        <div className="text-center mt-12">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            View All Projects
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
