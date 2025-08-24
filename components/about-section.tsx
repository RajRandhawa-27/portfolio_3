"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { aboutData } from "@/data/aboutData";

export function AboutSection() {
  // Check if component should render based on isRequired and data availability
  if (!aboutData.isRequired || !aboutData.description) {
    return null;
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Profile Image */}
          {aboutData.profileImage && (
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <Avatar className="w-80 h-80 border-4 border-border shadow-2xl">
                  <AvatarImage
                    src={aboutData.profileImage}
                    alt="Profile"
                    className="object-cover"
                  />
                  <AvatarFallback className="text-6xl font-bold bg-card text-card-foreground">
                    AJ
                  </AvatarFallback>
                </Avatar>
                {aboutData.mainStat && (
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-primary-foreground font-bold text-lg">
                      {aboutData.mainStat.number}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Right Column - Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Who is Alex Johnson?
              </h2>

              {/* Main Stat */}
              {aboutData.mainStat && (
                <div className="space-y-4">
                  <div className="text-6xl md:text-7xl font-bold text-primary">
                    {aboutData.mainStat.number}
                  </div>
                  <p className="text-xl text-muted-foreground">
                    {aboutData.mainStat.label}
                  </p>
                </div>
              )}

              {/* Description */}
              {aboutData.description && (
                <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                  <p>{aboutData.description}</p>
                  {aboutData.additionalInfo && (
                    <p>{aboutData.additionalInfo}</p>
                  )}
                </div>
              )}
            </div>

            {/* Testimonials Scroll */}
            {aboutData.testimonials && aboutData.testimonials.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                  What people say
                </h3>
                <div className="relative overflow-hidden">
                  <div className="flex gap-4 animate-scroll-horizontal">
                    {[...aboutData.testimonials, ...aboutData.testimonials].map(
                      (testimonial, index) => (
                        <Card
                          key={index}
                          className="flex-shrink-0 w-80 bg-card border-border hover:bg-card/80 transition-colors"
                        >
                          <CardContent className="p-6">
                            <div className="space-y-4">
                              <p className="text-card-foreground text-sm leading-relaxed">
                                &ldquo;{testimonial.quote}&rdquo;
                              </p>
                              <div className="flex items-center gap-3">
                                <Avatar className="w-10 h-10">
                                  <AvatarImage
                                    src={
                                      testimonial.avatar || "/placeholder.svg"
                                    }
                                    alt={testimonial.author}
                                  />
                                  <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                                    {testimonial.author
                                      .slice(0, 2)
                                      .toUpperCase()}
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
                      )
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-horizontal {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll-horizontal {
          animation: scroll-horizontal 30s linear infinite;
        }
        .animate-scroll-horizontal:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
