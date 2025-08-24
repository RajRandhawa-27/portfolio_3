"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";
import { skillsData } from "@/data/skillsData";

export function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Check if component should render based on isRequired and data availability
  if (
    !skillsData.isRequired ||
    !skillsData.skills ||
    skillsData.skills.length === 0
  ) {
    return null;
  }

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          {skillsData.title && (
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {skillsData.title}
            </h2>
          )}
          {skillsData.subtitle && (
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {skillsData.subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Left Column - Work Experience Timeline */}
          {skillsData.workExperience &&
            skillsData.workExperience.length > 0 && (
              <div className="space-y-8">
                <h3 className="text-2xl font-semibold text-foreground">
                  Work Experience
                </h3>
                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border"></div>

                  <div className="space-y-8">
                    {skillsData.workExperience.map((job, index) => (
                      <div
                        key={index}
                        className={`
                        relative pl-16 
                        ${isVisible ? "animate-fade-in-left" : "opacity-0"}
                      `}
                        style={{
                          animationDelay: `${index * 100}ms`,
                        }}
                      >
                        {/* Timeline Dot */}
                        <div className="absolute left-4 top-2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg"></div>

                        <Card className="bg-card border-border hover:bg-card/80 transition-colors">
                          <CardContent className="p-6">
                            <div className="space-y-3">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <h4 className="text-lg font-semibold text-card-foreground">
                                  {job.company}
                                </h4>
                                <span className="text-sm text-primary font-medium">
                                  {job.period}
                                </span>
                              </div>
                              <p className="text-accent font-medium">
                                {job.position}
                              </p>
                              <p className="text-muted-foreground text-sm leading-relaxed">
                                {job.description}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          {/* Right Column - Education Timeline */}
          {skillsData.education && skillsData.education.length > 0 && (
            <div className="space-y-8">
              <h3 className="text-2xl font-semibold text-foreground">
                Education
              </h3>
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border"></div>

                <div className="space-y-8">
                  {skillsData.education.map((edu, index) => (
                    <div
                      key={index}
                      className={`
                        relative pl-16 
                        ${isVisible ? "animate-fade-in-right" : "opacity-0"}
                      `}
                      style={{
                        animationDelay: `${index * 100}ms`,
                      }}
                    >
                      {/* Timeline Dot */}
                      <div className="absolute left-4 top-2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg"></div>

                      <Card className="bg-card border-border hover:bg-card/80 transition-colors">
                        <CardContent className="p-6">
                          <div className="space-y-3">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                              <h4 className="text-lg font-semibold text-card-foreground">
                                {edu.institution}
                              </h4>
                              <span className="text-sm text-primary font-medium">
                                {edu.period}
                              </span>
                            </div>
                            <p className="text-accent font-medium">
                              {edu.degree}
                            </p>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {edu.description}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Skills Grid */}
        {skillsData.skills && skillsData.skills.length > 0 && (
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Core Skills
              </h3>
              <p className="text-muted-foreground mb-8">
                Technologies and methodologies I work with
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-w-5xl mx-auto">
              {skillsData.skills.map((skill, index) => (
                <Badge
                  key={skill.name}
                  variant="secondary"
                  className={`
                    px-4 py-2 text-sm font-medium bg-card text-card-foreground border-border
                    hover:bg-primary hover:text-primary-foreground transition-all duration-300
                    cursor-pointer transform hover:scale-105
                    ${isVisible ? "animate-fade-in-up" : "opacity-0"}
                  `}
                  style={{
                    animationDelay: `${
                      (index +
                        (skillsData.workExperience?.length || 0) +
                        (skillsData.education?.length || 0)) *
                      50
                    }ms`,
                  }}
                >
                  {skill.name}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Technologies Grid */}
        {skillsData.technologies && skillsData.technologies.length > 0 && (
          <div className="space-y-8 mt-16">
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Technologies
              </h3>
              <p className="text-muted-foreground mb-8">
                Tools and technologies I use
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-w-5xl mx-auto">
              {skillsData.technologies.map((tech, index) => (
                <Badge
                  key={tech.name}
                  variant="outline"
                  className={`
                    px-4 py-2 text-sm font-medium border-primary text-primary
                    hover:bg-primary hover:text-primary-foreground transition-all duration-300
                    cursor-pointer transform hover:scale-105
                    ${isVisible ? "animate-fade-in-up" : "opacity-0"}
                  `}
                  style={{
                    animationDelay: `${
                      (index +
                        (skillsData.skills?.length || 0) +
                        (skillsData.workExperience?.length || 0) +
                        (skillsData.education?.length || 0)) *
                      50
                    }ms`,
                  }}
                >
                  {tech.name}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-left {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fade-in-right {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }

        .animate-fade-in-left {
          animation: fade-in-left 0.6s ease-out forwards;
        }

        .animate-fade-in-right {
          animation: fade-in-right 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
