"use client";

import { useState } from "react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote:
        "Alimbrary transformed our entire digital presence. Their team understood our vision perfectly and delivered a solution that exceeded our expectations.",
      author: "Sarah Mitchell",
      role: "CEO, TechVenture Inc.",
      rating: 5,
    },
    {
      id: 2,
      quote:
        "Working with Alimbrary was seamless. They provided outstanding technical expertise and maintained clear communication throughout the project.",
      author: "Michael Chen",
      role: "Founder, DataFlow Systems",
      rating: 5,
    },
    {
      id: 3,
      quote:
        "The AI chatbot solution they built for us increased our customer support efficiency by 60%. Truly exceptional work and amazing team.",
      author: "Jessica Rodriguez",
      role: "Operations Director, CloudScale",
      rating: 5,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="testimonials" className="py-16 md:py-24 px-safe-left px-safe-right">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="space-y-3 mb-12 md:mb-16 text-center">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide">
            Client Stories
          </p>
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground">
            What Our Clients Say
          </h2>
        </div>

        {/* Testimonials Slider */}
        <div className="max-w-3xl mx-auto">
          {/* Active Testimonial */}
          <div className="bg-white rounded-xl p-8 md:p-12 border border-border-light min-h-64 flex flex-col justify-between">
            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: testimonials[activeIndex].rating }).map(
                (_, i) => (
                  <span key={i} className="text-2xl">
                    ★
                  </span>
                )
              )}
            </div>

            {/* Quote */}
            <blockquote className="text-lg md:text-xl text-foreground italic leading-relaxed mb-8">
              "{testimonials[activeIndex].quote}"
            </blockquote>

            {/* Author */}
            <div>
              <p className="font-semibold text-foreground">
                {testimonials[activeIndex].author}
              </p>
              <p className="text-neutral text-sm">
                {testimonials[activeIndex].role}
              </p>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-8 bg-primary"
                    : "bg-border-light hover:bg-neutral"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
