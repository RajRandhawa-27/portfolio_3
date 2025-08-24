import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { heroData } from "@/data/heroData";

export function HeroSection() {
  // Check if component should render based on isRequired and data availability
  if (!heroData.isRequired || !heroData.name) {
    return null;
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 pt-32">
      {/* Main Content */}
      <div className="text-center space-y-8 max-w-4xl mx-auto">
        {/* Name and Title */}
        <div className="space-y-4">
          {heroData.name && (
            <h1 className="text-6xl md:text-7xl font-bold text-foreground tracking-tight">
              {heroData.name}
            </h1>
          )}
          {heroData.subtitle && (
            <p className="text-lg text-muted-foreground">{heroData.subtitle}</p>
          )}
        </div>

        {/* Description */}
        {heroData.description && (
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {heroData.description}
          </p>
        )}

        {/* CTA Button */}
        {heroData.cta && (
          <div className="pt-8">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-medium transition-all duration-300 hover:scale-105"
              onClick={() => {
                const projectsSection = document.getElementById("projects");
                if (projectsSection) {
                  projectsSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              {heroData.cta}
            </Button>
          </div>
        )}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <button
          onClick={() => {
            const aboutSection = document.getElementById("about");
            if (aboutSection) {
              aboutSection.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center hover:border-foreground transition-colors cursor-pointer"
        >
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
