"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { testimonialsData } from "@/data/testimonialsData";
import { Testimonial } from "@/lib/types";

export function TestimonialsSection() {
  // Check if component should render based on isRequired and data availability
  if (
    !testimonialsData.isRequired ||
    !testimonialsData.testimonials ||
    testimonialsData.testimonials.length === 0
  ) {
    return null;
  }

  const firstRow = testimonialsData.testimonials.slice(0, 4);
  const secondRow = testimonialsData.testimonials.slice(4, 8);

  return (
    <section className="py-20 overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 mb-16">
        {testimonialsData.title && (
          <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-4">
            {testimonialsData.title}
          </h2>
        )}
        {testimonialsData.subtitle && (
          <p className="text-xl text-muted-foreground text-center max-w-2xl mx-auto">
            {testimonialsData.subtitle}
          </p>
        )}
      </div>

      <div className="space-y-8">
        {/* First Row - Left to Right */}
        {firstRow.length > 0 && (
          <div className="relative">
            <div className="flex gap-6 animate-scroll-left">
              {[...firstRow, ...firstRow, ...firstRow].map(
                (testimonial, index) => (
                  <TestimonialCard
                    key={`row1-${index}`}
                    testimonial={testimonial}
                  />
                )
              )}
            </div>
            {/* Fade effects */}
            <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-background to-transparent pointer-events-none z-10" />
            <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-background to-transparent pointer-events-none z-10" />
          </div>
        )}

        {/* Second Row - Right to Left */}
        {secondRow.length > 0 && (
          <div className="relative">
            <div className="flex gap-6 animate-scroll-right">
              {[...secondRow, ...secondRow, ...secondRow].map(
                (testimonial, index) => (
                  <TestimonialCard
                    key={`row2-${index}`}
                    testimonial={testimonial}
                  />
                )
              )}
            </div>
            {/* Fade effects */}
            <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-background to-transparent pointer-events-none z-10" />
            <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-background to-transparent pointer-events-none z-10" />
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }

        @keyframes scroll-right {
          0% {
            transform: translateX(-33.333%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-scroll-left {
          animation: scroll-left 40s linear infinite;
        }

        .animate-scroll-right {
          animation: scroll-right 40s linear infinite;
        }

        .animate-scroll-left:hover,
        .animate-scroll-right:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}

interface TestimonialCardProps {
  testimonial: Testimonial;
}

function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="flex-shrink-0 w-80 bg-card border-border hover:bg-card/80 transition-all duration-300 hover:scale-105 hover:shadow-lg">
      <CardContent className="p-6">
        <div className="space-y-4">
          <p className="text-card-foreground text-sm leading-relaxed">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10 border-2 border-border">
              <AvatarImage
                src={testimonial.avatar || "/placeholder.svg"}
                alt={testimonial.author}
                className="object-cover"
              />
              <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
                {testimonial.author.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-primary font-medium text-sm">
                {testimonial.author}
              </p>
              <p className="text-muted-foreground text-xs">
                {testimonial.role}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
