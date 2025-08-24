"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { useState } from "react";
import { projectsData } from "@/data/projectsData";

export function ProjectsSection() {
  const [filter, setFilter] = useState("All");

  // Check if component should render based on isRequired and data availability
  if (
    !projectsData.isRequired ||
    !projectsData.projects ||
    projectsData.projects.length === 0
  ) {
    return null;
  }

  const filteredProjects =
    filter === "All"
      ? projectsData.projects
      : projectsData.projects.filter((project) => project.category === filter);

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          {projectsData.title && (
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {projectsData.title}
            </h2>
          )}
          {projectsData.subtitle && (
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {projectsData.subtitle}
            </p>
          )}
        </div>

        {/* Filter Buttons */}
        {projectsData.categories && projectsData.categories.length > 0 && (
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {projectsData.categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                onClick={() => setFilter(category)}
                className={`
                  px-6 py-2 transition-all duration-300
                  ${
                    filter === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-transparent border-border text-foreground hover:bg-card hover:text-card-foreground"
                  }
                `}
              >
                {category}
              </Button>
            ))}
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id || index}
              className="group bg-card border-border overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-105"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  {project.liveUrl && (
                    <Button
                      size="sm"
                      variant="secondary"
                      className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30"
                      onClick={() => window.open(project.liveUrl, "_blank")}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Live
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button
                      size="sm"
                      variant="secondary"
                      className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30"
                      onClick={() => window.open(project.githubUrl, "_blank")}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                  )}
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies &&
                      project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="text-xs bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          {tech}
                        </Badge>
                      ))}
                    {project.year && (
                      <Badge
                        variant="outline"
                        className="text-xs border-primary text-primary"
                      >
                        {project.year}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="px-8 py-4 text-lg border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 bg-transparent"
          >
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
