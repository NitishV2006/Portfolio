import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ExternalLink, Award, ChevronLeft, ChevronRight, Trophy, Shield, Medal, Star } from "lucide-react";
import { useState } from "react";

const heroicAchievements = [
  {
    title: "DATABASE MASTERY",
    codename: "DATA GUARDIAN",
    academy: "NPTEL ACADEMY",
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    verificationLink: "#",
    description: "Mastered the mystical arts of Database Management Systems, SQL mastery, and data optimization protocols.",
    powerLevel: "ALPHA",
    achievementType: "TACTICAL",
    energyColor: "from-secondary to-accent"
  },
  {
    title: "POWERBI WIZARD",
    codename: "INSIGHT MASTER",
    academy: "OFFICE MASTER GUILD",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop",
    verificationLink: "#",
    description: "Unlocked the power of Business Intelligence and data visualization using Microsoft's sacred Power BI tools.",
    powerLevel: "BETA",
    achievementType: "STRATEGIC",
    energyColor: "from-accent to-primary"
  },
  {
    title: "PYTHON SORCERER",
    codename: "CODE SERPENT",
    academy: "CISCO COMMAND",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=300&h=200&fit=crop",
    verificationLink: "#",
    description: "Achieved mastery over Python's fundamental and advanced magical programming concepts.",
    powerLevel: "ALPHA",
    achievementType: "COMBAT",
    energyColor: "from-primary to-secondary"
  },
  {
    title: "DATA ANALYST",
    codename: "PATTERN READER",
    academy: "MICROSOFT INSTITUTE",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop",
    verificationLink: "#",
    description: "Gained comprehensive knowledge of data analysis techniques and methodologies for intelligence gathering.",
    powerLevel: "GAMMA",
    achievementType: "INTEL",
    energyColor: "from-secondary to-primary"
  },
  {
    title: "AWS ARCHITECT",
    codename: "CLOUD COMMANDER",
    academy: "AMAZON WEB SERVICES",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&h=200&fit=crop",
    verificationLink: "#",
    description: "Completed intensive simulation training for AWS cloud architecture and advanced solutions design.",
    powerLevel: "BETA",
    achievementType: "INFRASTRUCTURE",
    energyColor: "from-accent to-secondary"
  },
  {
    title: "AI AGENT ARCHITECT",
    codename: "AGENT OVERLORD",
    academy: "LYZR AI ACADEMY",
    image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=300&h=200&fit=crop",
    verificationLink: "#",
    description: "Conquered the ultimate challenge of advanced AI agent development and multi-agent architecture design.",
    powerLevel: "OMEGA",
    achievementType: "LEGENDARY",
    energyColor: "from-primary via-accent to-secondary"
  }
];

const getAchievementIcon = (type: string) => {
  switch (type) {
    case "LEGENDARY": return Trophy;
    case "COMBAT": return Shield;
    case "STRATEGIC": return Star;
    case "INTEL": return Award;
    default: return Medal;
  }
};

const getPowerLevelColor = (level: string) => {
  switch (level) {
    case "OMEGA": return "bg-gradient-to-r from-accent to-primary";
    case "ALPHA": return "bg-gradient-to-r from-primary to-secondary";
    case "BETA": return "bg-gradient-to-r from-secondary to-accent";
    default: return "bg-gradient-to-r from-accent to-secondary";
  }
};

export const CertificationsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 3;
  const maxIndex = Math.max(0, heroicAchievements.length - itemsPerView);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section id="certifications" className="py-32 px-4 sm:px-6 lg:px-8 relative section-marvel-red">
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
            🏆 LEGENDARY ACHIEVEMENTS 🏆
          </Badge>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-7xl text-foreground mb-6 tracking-wider">
            HEROIC <span className="text-primary">ACHIEVEMENTS</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mb-6" />
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Each certification represents a conquered challenge, a mastered power, and a step closer to 
            ultimate digital supremacy. These achievements forge the foundation of my 
            <span className="text-primary font-heading font-bold"> TECHNOLOGICAL ARSENAL</span>.
          </p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`
              }}
            >
              {heroicAchievements.map((achievement, index) => {
                const IconComponent = getAchievementIcon(achievement.achievementType);
                return (
                  <div
                    key={achievement.title}
                    className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-4"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -8, scale: 1.02 }}
                      className="h-full"
                    >
                      <Card className="comic-panel energy-glow h-full bg-gradient-to-br from-card/90 to-muted/60 border-2 border-primary/30 hover:border-accent/60 transition-all duration-500 group overflow-hidden">
                        
                        {/* Achievement Image */}
                        <div className="relative overflow-hidden">
                          <ImageWithFallback
                            src={achievement.image}
                            alt={achievement.title}
                            className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className={`absolute inset-0 bg-gradient-to-br ${achievement.energyColor} opacity-0 group-hover:opacity-80 transition-opacity duration-500`} />
                          
                          {/* Power Level Badge */}
                          <div className="absolute top-3 right-3">
                            <Badge className={`${getPowerLevelColor(achievement.powerLevel)} text-white font-heading text-xs px-2 py-1 border border-accent/50`}>
                              {achievement.powerLevel}
                            </Badge>
                          </div>

                          {/* Achievement Type */}
                          <div className="absolute top-3 left-3">
                            <div className="bg-card/90 backdrop-blur-sm p-2 rounded-full border border-accent/30">
                              <IconComponent className="w-4 h-4 text-accent" />
                            </div>
                          </div>

                          {/* Verification overlay */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <Button
                              size="sm"
                              className="hero-btn bg-accent/20 backdrop-blur-sm text-white border-accent/50 hover:bg-accent/40 font-heading"
                              onClick={() => window.open(achievement.verificationLink, '_blank')}
                            >
                              <ExternalLink className="w-4 h-4 mr-2" />
                              VERIFY
                            </Button>
                          </div>
                        </div>

                        <CardContent className="p-6 space-y-4">
                          {/* Achievement Header */}
                          <div className="space-y-2">
                            <h3 className="font-heading text-lg text-foreground group-hover:text-accent transition-colors duration-300">
                              {achievement.title}
                            </h3>
                            <p className="font-comic text-sm text-primary">
                              {achievement.codename}
                            </p>
                            <div className="flex items-center space-x-2">
                              <Shield className="w-4 h-4 text-secondary" />
                              <span className="text-sm text-muted-foreground font-heading">
                                {achievement.academy}
                              </span>
                            </div>
                          </div>

                          {/* Achievement Description */}
                          <p className="font-body text-sm text-muted-foreground leading-relaxed">
                            {achievement.description}
                          </p>

                          {/* Achievement Stats */}
                          <div className="hologram p-3 rounded-lg">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <Award className="w-4 h-4 text-accent" />
                                <span className="text-xs font-heading text-muted-foreground">TYPE:</span>
                              </div>
                              <Badge 
                                variant="outline"
                                className="border-accent/30 text-accent font-heading text-xs"
                              >
                                {achievement.achievementType}
                              </Badge>
                            </div>
                          </div>

                          {/* Power Level Indicator */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-heading text-muted-foreground">POWER LEVEL</span>
                              <span className="text-xs font-heading text-accent">{achievement.powerLevel}</span>
                            </div>
                            <div className="power-level h-2" />
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Navigation Controls */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 hologram border-accent/50 text-accent hover:bg-accent/20 hover:border-accent shadow-lg energy-glow"
            onClick={prevSlide}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 hologram border-accent/50 text-accent hover:bg-accent/20 hover:border-accent shadow-lg energy-glow"
            onClick={nextSlide}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center mt-8 space-x-3">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-accent shadow-lg shadow-accent/50' 
                  : 'bg-muted hover:bg-accent/50'
              }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>

        {/* Achievement Summary */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="comic-panel p-8 max-w-2xl mx-auto energy-glow">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Trophy className="w-6 h-6 text-accent" />
              <h3 className="font-heading text-2xl text-foreground">
                <span className="text-accent">LEGEND</span> IN THE MAKING
              </h3>
              <Trophy className="w-6 h-6 text-accent" />
            </div>
            <p className="font-body text-muted-foreground mb-6">
              Each achievement unlocks new capabilities and strengthens my resolve to protect the digital realm. 
              The journey to becoming the ultimate AI superhero continues!
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-heading text-accent mb-1">6+</div>
                <div className="text-xs font-heading text-muted-foreground uppercase tracking-wide">
                  ACHIEVEMENTS
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-heading text-primary mb-1">3</div>
                <div className="text-xs font-heading text-muted-foreground uppercase tracking-wide">
                  OMEGA LEVEL
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-heading text-secondary mb-1">∞</div>
                <div className="text-xs font-heading text-muted-foreground uppercase tracking-wide">
                  POTENTIAL
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};