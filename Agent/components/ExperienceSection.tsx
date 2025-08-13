import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Building2, Calendar, MapPin, Shield, Users, Target, Zap, Award } from "lucide-react";

const heroicAlliances = [
  {
    organization: "VAULT OF CODES",
    rank: "AI AGENT SPECIALIST",
    missionPeriod: "May 2025 – Jun 2025",
    headquarters: "Remote Command Center",
    description: "Joined elite AI specialists to forge 20+ structured prompts for intelligent agents. Enhanced agent accuracy by 40% and created modular prompt frameworks to optimize digital warfare efficiency.",
    heroicAchievements: [
      "Boosted AI agent precision by 40%",
      "Forged 20+ structured command prompts",
      "Designed modular prompt architecture",
      "Optimized token efficiency protocols"
    ],
    powerSuite: ["AI Agents", "Prompt Engineering", "Python", "LLM Optimization"],
    allianceColor: "bg-secondary",
    energySignature: "from-secondary via-accent to-primary",
    threatLevel: "ALPHA",
    status: "MISSION ACCOMPLISHED"
  },
  {
    organization: "GOOGLE DEVELOPERS COALITION",
    rank: "ML RESEARCH OPERATIVE",
    missionPeriod: "Apr 2025 – Jun 2025",
    headquarters: "Remote Research Lab",
    description: "Allied with Google's developer force to explore 10+ Python ML libraries. Created comprehensive demo arsenals, authored tactical documentation, and helped design AI-powered educational defense systems.",
    heroicAchievements: [
      "Mastered 10+ Python ML libraries",
      "Created comprehensive demo arsenals",
      "Authored strategic documentation",
      "Designed AI educational defense tools"
    ],
    powerSuite: ["Python", "Machine Learning", "Documentation", "Educational Technology"],
    allianceColor: "bg-accent",
    energySignature: "from-accent via-primary to-secondary",
    threatLevel: "BETA",
    status: "ACTIVE PARTNERSHIP"
  }
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-32 px-4 sm:px-6 lg:px-8 relative section-marvel-blue">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <Badge 
            variant="outline" 
            className="hologram border-secondary/50 text-secondary mb-6 px-6 py-3 font-comic text-lg"
          >
            🛡️ HEROIC ALLIANCES 🛡️
          </Badge>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-7xl text-foreground mb-6 tracking-wider">
            ELITE <span className="text-secondary">ALLIANCES</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mb-6" />
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Strategic partnerships with legendary organizations where I've honed my superpowers, 
            contributed to world-saving missions, and built alliances that strengthen the 
            <span className="text-secondary font-heading font-bold"> DIGITAL DEFENSE NETWORK</span>.
          </p>
        </motion.div>

        <div className="relative marvel-timeline">
          {heroicAlliances.map((alliance, index) => (
            <motion.div
              key={alliance.organization}
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              viewport={{ once: true }}
              className={`mb-16 flex flex-col md:flex-row items-center ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="flex-1 w-full md:w-1/2 px-4">
                <Card className="comic-panel energy-glow bg-gradient-to-br from-card/90 to-muted/60 border-2 border-secondary/30 hover:border-accent/60 transition-all duration-500 group">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      {/* Alliance Header */}
                      <div className="flex items-start justify-between flex-wrap gap-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <Shield className="w-6 h-6 text-accent" />
                            <h3 className="font-heading text-xl text-foreground group-hover:text-accent transition-colors duration-300">
                              {alliance.rank}
                            </h3>
                          </div>
                          <div className="flex items-center space-x-2 mb-2">
                            <Building2 className="w-5 h-5 text-secondary" />
                            <span className="font-heading text-lg text-secondary">
                              {alliance.organization}
                            </span>
                          </div>
                          <Badge className={`${alliance.allianceColor} text-white font-heading text-xs mb-2`}>
                            {alliance.status}
                          </Badge>
                        </div>
                        
                        {/* Alliance Emblem */}
                        <div className={`w-16 h-16 bg-gradient-to-br ${alliance.energySignature} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border-2 border-accent shadow-lg shadow-accent/30`}>
                          <Users className="w-8 h-8 text-white" />
                        </div>
                      </div>

                      {/* Mission Details */}
                      <div className="hologram p-4 rounded-lg">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-accent" />
                            <span className="text-muted-foreground font-heading">
                              {alliance.missionPeriod}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-primary" />
                            <span className="text-muted-foreground font-heading">
                              {alliance.headquarters}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Mission Briefing */}
                      <p className="font-body text-muted-foreground leading-relaxed">
                        {alliance.description}
                      </p>

                      {/* Heroic Achievements */}
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                          <Target className="w-5 h-5 text-accent" />
                          <h4 className="font-heading text-secondary">HEROIC ACHIEVEMENTS:</h4>
                        </div>
                        <ul className="space-y-2 pl-4">
                          {alliance.heroicAchievements.map((achievement, achievementIndex) => (
                            <motion.li
                              key={achievement}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.4, delay: (index * 0.3) + (achievementIndex * 0.1) }}
                              viewport={{ once: true }}
                              className="flex items-center space-x-3 text-muted-foreground"
                            >
                              <div className="w-2 h-2 bg-gradient-to-r from-accent to-primary rounded-full" />
                              <span className="font-body">{achievement}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      {/* Power Suite */}
                      <div>
                        <div className="flex items-center space-x-2 mb-3">
                          <Zap className="w-4 h-4 text-accent" />
                          <span className="font-heading text-sm text-accent tracking-wide">POWER SUITE</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {alliance.powerSuite.map((power) => (
                            <Badge 
                              key={power} 
                              variant="outline"
                              className="hologram border-accent/30 text-muted-foreground hover:text-accent hover:border-accent/60 transition-colors duration-300 font-heading text-xs"
                            >
                              {power}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Threat Level */}
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="flex items-center space-x-2">
                          <Award className="w-4 h-4 text-primary" />
                          <span className="font-heading text-sm text-muted-foreground">THREAT LEVEL:</span>
                        </div>
                        <Badge 
                          variant="secondary"
                          className={`${alliance.allianceColor} text-white font-heading`}
                        >
                          {alliance.threatLevel}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Timeline Node */}
              <div className="flex-shrink-0 relative my-8 md:my-0 md:mx-8">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-secondary rounded-full border-4 border-card shadow-xl shadow-accent/30 z-10 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent to-secondary rounded-full animate-pulse opacity-60" />
                </div>
                {/* Energy pulse */}
                <div className="absolute inset-0 w-8 h-8 bg-accent rounded-full animate-ping opacity-30" />
              </div>

              <div className="flex-1 w-full md:w-1/2"></div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="comic-panel p-8 max-w-3xl mx-auto energy-glow">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Shield className="w-6 h-6 text-secondary" />
              <h3 className="font-heading text-2xl text-foreground">
                READY TO <span className="text-secondary">UNITE FORCES?</span>
              </h3>
              <Shield className="w-6 h-6 text-secondary" />
            </div>
            <p className="font-body text-muted-foreground mb-6">
              These alliances have forged my abilities and expanded my network. 
              Let's discuss how our combined powers can tackle your next challenge!
            </p>
            <Button 
              className="hero-btn px-8 py-3 font-heading"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Users className="w-5 h-5 mr-2" />
              JOIN THE ALLIANCE
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};