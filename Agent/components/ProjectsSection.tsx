import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ExternalLink, Github, Users, Calendar, TrendingUp, Target, Shield, Zap } from "lucide-react";

const heroMissions = [
  {
    title: "EVENT SPARK",
    codename: "MISSION: CAMPUS UNITY",
    description: "Deployed a full-stack fortress to unite 500+ heroes for campus events. Implemented real-time communication arrays via Firebase, reducing coordination chaos by 70%.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    technologies: ["Supabase", "React", "Node.js", "Firebase"],
    powerMetrics: [
      { icon: Users, label: "HEROES UNITED", value: "500+", color: "text-accent" },
      { icon: TrendingUp, label: "EFFICIENCY BOOST", value: "70%", color: "text-primary" },
      { icon: Calendar, label: "MISSIONS COMPLETED", value: "50+", color: "text-secondary" }
    ],
    links: {
      demo: "#",
      github: "#"
    },
    status: "MISSION ACCOMPLISHED",
    threat: "COORDINATION CHAOS",
    energyGradient: "from-secondary via-accent to-primary"
  },
  {
    title: "MULTI-AGENT COMMAND",
    codename: "OPERATION: SCHEDULE MASTER",
    description: "Assembled an AI coalition to automate university operations - class scheduling, exam coordination, and classroom allocation. Achieved 85% conflict-resolution success using cooperative agent protocols.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
    technologies: ["Python", "AI Agents", "Machine Learning", "Algorithm Design"],
    powerMetrics: [
      { icon: TrendingUp, label: "SUCCESS RATE", value: "85%", color: "text-accent" },
      { icon: Users, label: "CLASSES PROTECTED", value: "100+", color: "text-primary" },
      { icon: Target, label: "CONFLICTS RESOLVED", value: "95%", color: "text-secondary" }
    ],
    links: {
      demo: "#",
      github: "#"
    },
    status: "ACTIVE DEFENSE",
    threat: "SCHEDULING CHAOS",
    energyGradient: "from-primary via-accent to-secondary"
  },
  {
    title: "SKILL CONNECT",
    codename: "MISSION: KNOWLEDGE NETWORK",
    description: "Built a collaborative platform where heroes unite to share skills, tackle projects together, and empower each other's growth. Created a network that transforms isolated learning into community-driven success.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
    technologies: ["React", "Node.js", "Community Building", "Collaboration Tools"],
    powerMetrics: [
      { icon: Users, label: "HEROES CONNECTED", value: "150+", color: "text-accent" },
      { icon: TrendingUp, label: "SKILL EXCHANGES", value: "80+", color: "text-primary" },
      { icon: Shield, label: "PROJECTS SUPPORTED", value: "25+", color: "text-secondary" }
    ],
    links: {
      demo: "#",
      github: "#"
    },
    status: "BUILDING COMMUNITY",
    threat: "ISOLATION & KNOWLEDGE GAPS",
    energyGradient: "from-accent via-secondary to-primary"
  }
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-32 px-4 sm:px-6 lg:px-8 relative section-marvel-red">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <Badge 
            variant="outline" 
            className="hologram border-primary/50 text-primary mb-6 px-6 py-3 font-comic text-lg"
          >
            🔥 HEROIC MISSIONS 🔥
          </Badge>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-7xl text-foreground mb-6 tracking-wider">
            LEGENDARY <span className="text-primary">MISSIONS</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mb-6" />
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Real-world battles where <span className="text-accent font-heading font-bold">AI SUPERPOWERS</span> meet 
            practical solutions. Each mission represents a victory against digital chaos and a step toward 
            protecting humanity's technological future.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {heroMissions.map((mission, index) => (
            <motion.div
              key={mission.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -12, scale: 1.02 }}
              className="group h-full"
            >
              <Card className="comic-panel energy-glow h-full bg-gradient-to-br from-card/80 to-muted/50 border-2 border-primary/30 hover:border-accent/60 transition-all duration-500">
                
                {/* Mission Image & Status */}
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={mission.image}
                    alt={mission.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Energy overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${mission.energyGradient} opacity-0 group-hover:opacity-90 transition-opacity duration-500 flex items-center justify-center`}>
                    <div className="text-center space-y-4">
                      <div className="flex space-x-4">
                        <Button
                          size="sm"
                          className="hero-btn bg-accent/20 backdrop-blur-sm text-white border-accent/50 hover:bg-accent/30 font-heading"
                          onClick={() => window.open(mission.links.demo, '_blank')}
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          DEPLOY
                        </Button>
                        <Button
                          size="sm"
                          className="hero-btn bg-primary/20 backdrop-blur-sm text-white border-primary/50 hover:bg-primary/30 font-heading"
                          onClick={() => window.open(mission.links.github, '_blank')}
                        >
                          <Github className="w-4 h-4 mr-2" />
                          SOURCE
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-accent/90 text-accent-foreground font-heading text-xs px-2 py-1">
                      {mission.status}
                    </Badge>
                  </div>

                  {/* Threat Indicator */}
                  <div className="absolute top-4 left-4">
                    <Badge variant="destructive" className="bg-primary/90 text-white font-heading text-xs px-2 py-1">
                      VS: {mission.threat}
                    </Badge>
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <div className="space-y-2">
                    <CardTitle className="font-heading text-xl text-foreground group-hover:text-accent transition-colors duration-300">
                      {mission.title}
                    </CardTitle>
                    <p className="font-comic text-sm text-primary">
                      {mission.codename}
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Mission Briefing */}
                  <p className="font-body text-muted-foreground leading-relaxed">
                    {mission.description}
                  </p>

                  {/* Tech Arsenal */}
                  <div>
                    <div className="flex items-center space-x-2 mb-3">
                      <Zap className="w-4 h-4 text-accent" />
                      <span className="font-heading text-sm text-accent tracking-wide">TECH ARSENAL</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {mission.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="hologram border-accent/30 text-muted-foreground hover:text-accent hover:border-accent/60 transition-colors duration-300 font-heading text-xs"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Power Metrics */}
                  <div className="comic-panel p-4 bg-gradient-to-r from-muted/20 to-card/20">
                    <div className="flex items-center space-x-2 mb-4">
                      <Shield className="w-4 h-4 text-secondary" />
                      <span className="font-heading text-sm text-secondary tracking-wide">MISSION STATS</span>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      {mission.powerMetrics.map((metric) => {
                        const IconComponent = metric.icon;
                        return (
                          <div key={metric.label} className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <IconComponent className={`w-4 h-4 ${metric.color}`} />
                              <span className="text-xs text-muted-foreground font-heading tracking-wide">
                                {metric.label}
                              </span>
                            </div>
                            <span className={`font-heading text-sm ${metric.color}`}>
                              {metric.value}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="comic-panel p-8 max-w-2xl mx-auto">
            <h3 className="font-heading text-2xl text-foreground mb-4">
              READY FOR THE NEXT <span className="text-accent">MISSION?</span>
            </h3>
            <p className="font-body text-muted-foreground mb-6">
              These victories are just the beginning. Let's join forces to tackle your next digital challenge!
            </p>
            <Button 
              className="hero-btn px-8 py-3 font-heading"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Target className="w-5 h-5 mr-2" />
              ASSEMBLE TEAM
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};