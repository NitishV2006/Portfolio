import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import exampleImage from 'figma:asset/9dbe4a5ff63dfc24e3f969b60a3887971b54508a.png';
import { portfolioService } from "../utils/portfolio-service";
import { useEffect } from "react";
import {
  GraduationCap,
  Award,
  MapPin,
  Calendar,
  Star,
  Zap,
  Shield,
  Book,
  Download,
  Server,
  Database,
  Globe
} from "lucide-react";

export const AboutSection = () => {


  const handleDownloadResume = async () => {
    try {
      // Track the download
      await portfolioService.trackResumeDownload();
      
      // Open the live portfolio site in a new tab for resume access
      window.open('https://nitishvellanki.tiiny.site', '_blank');
    } catch (error) {
      console.error('Error tracking resume download:', error);
      // Still allow access even if tracking fails
      window.open('https://nitishvellanki.tiiny.site', '_blank');
    }
  };

  useEffect(() => {
    // Track page visit
    portfolioService.trackPageVisit('about');
  }, []);

  return (
    <section
      id="about"
      className="py-32 px-4 sm:px-6 lg:px-8 relative section-marvel-red"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-7xl text-foreground mb-8 tracking-wider">
            THE <span className="text-accent">HERO</span>{" "}
            EMERGES
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mb-8" />
          <Badge
            variant="outline"
            className="hologram border-accent/50 text-accent px-6 py-2 font-comic text-lg bg-accent/5 shadow-lg"
          >
            ⚡ DISCOVER THE ORIGIN ⚡
          </Badge>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <p className="font-body text-xl text-muted-foreground leading-relaxed">
                Born from the digital realm, I am a{" "}
                <span className="text-accent font-heading font-bold">
                  FULL-STACK AI DEVELOPER
                </span>{" "}
                studying at Vignan's Institute of Information
                Technology. My superpowers span across AI
                agents, multi-agent systems, backend development,
                and the mystical arts of full-stack engineering.
              </p>

              <div className="comic-panel p-6 bg-gradient-to-br from-accent/5 to-primary/5">
                <div className="flex items-center space-x-3 mb-4">
                  <Zap className="w-6 h-6 text-accent animate-pulse" />
                  <h3 className="font-heading text-xl text-accent">
                    SPECIAL ABILITIES
                  </h3>
                </div>
                <p className="font-body text-lg text-muted-foreground leading-relaxed">
                  I master the power of intelligent agents,
                  craft scalable backend architectures, design
                  robust databases, and forge AI-driven solutions.
                  My mission: bridge the gap between
                  <span className="text-primary font-heading font-bold">
                    {" "}
                    COMPLEX AI TECHNOLOGIES{" "}
                  </span>
                  and real-world applications that protect
                  humanity's digital future!
                </p>
                
                {/* CodeChef Achievement */}
                <div className="flex items-center justify-center my-6">
                  <motion.div 
                    className="comic-panel p-4 bg-gradient-to-r from-accent/10 to-primary/10 border-2 border-accent/50 rounded-lg"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center border-2 border-accent">
                        <Award className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-heading text-accent text-lg">2-STAR CODER</div>
                        <div className="text-muted-foreground text-sm font-heading">CODECHEF CHAMPION</div>
                      </div>
                      <div className="flex space-x-1">
                        <Star className="w-4 h-4 text-accent fill-accent" />
                        <Star className="w-4 h-4 text-accent fill-accent" />
                      </div>
                    </div>
                  </motion.div>
                </div>
                
                {/* Tech Stack Icons */}
                <div className="flex items-center justify-center space-x-6 mt-6 pt-4 border-t border-accent/20">
                  <motion.div 
                    className="flex flex-col items-center space-y-1"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Globe className="w-6 h-6 text-secondary" />
                    <span className="text-xs font-heading text-muted-foreground">FRONTEND</span>
                  </motion.div>
                  <motion.div 
                    className="flex flex-col items-center space-y-1"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Server className="w-6 h-6 text-primary" />
                    <span className="text-xs font-heading text-muted-foreground">BACKEND</span>
                  </motion.div>
                  <motion.div 
                    className="flex flex-col items-center space-y-1"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Database className="w-6 h-6 text-accent" />
                    <span className="text-xs font-heading text-muted-foreground">DATABASE</span>
                  </motion.div>
                </div>
              </div>
            </div>



            <Separator className="bg-gradient-to-r from-primary via-accent to-secondary h-0.5" />

            {/* Training Academy */}
            <Card className="comic-panel energy-glow bg-gradient-to-br from-card/90 to-muted/70">
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  <div className="bg-gradient-to-br from-accent/20 to-primary/20 p-4 rounded-full border-2 border-accent">
                    <GraduationCap className="w-10 h-10 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-4">
                      <Book className="w-6 h-6 text-secondary" />
                      <h3 className="font-heading text-2xl text-foreground">
                        TRAINING ACADEMY
                      </h3>
                    </div>
                    <div className="space-y-4">
                      <div className="hologram p-4 rounded-lg">
                        <h4 className="font-heading text-lg text-foreground mb-2">
                          BACHELOR OF TECHNOLOGY - DATA SCIENCE
                        </h4>
                        <p className="text-muted-foreground mb-3 font-body">
                          Vignan's Institute of Information
                          Technology
                        </p>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span className="font-heading">
                            2023 - 2027
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Resume Download */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Button 
                onClick={handleDownloadResume}
                className="hero-btn px-8 py-4 font-heading text-lg energy-glow"
              >
                <Download className="w-5 h-5 mr-3" />
                DOWNLOAD HERO DOSSIER
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative group">
              {/* Power aura */}
              <div className="absolute inset-0 bg-gradient-conic from-primary via-accent to-secondary rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-30 animate-pulse" />

              {/* Hero portrait container */}
              <div className="relative comic-panel p-2 transform group-hover:-translate-y-4 transition-transform duration-500 energy-glow">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={exampleImage}
                    alt="Nitish Bala Souri Raj Vellanki - AI Superhero"
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

                  {/* Hero identifier overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="hologram p-3 rounded-lg bg-card/90 backdrop-blur-sm">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-3 h-3 bg-accent rounded-full animate-pulse" />
                        <span className="font-heading text-sm text-accent">
                          HERO IDENTIFICATION
                        </span>
                      </div>
                      <div className="text-foreground font-heading text-lg">
                        NITISH.DEV
                      </div>
                      <div className="text-muted-foreground font-body text-sm">
                        AI & Full-Stack Developer
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status indicator */}
              <motion.div
                className="absolute -bottom-8 -right-8 comic-panel p-4 rounded-xl energy-glow bg-gradient-to-br from-card/95 to-muted/80 border-2 border-accent/30"
                initial={{ scale: 0, rotate: -10 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.8,
                  type: "spring",
                }}
                viewport={{ once: true }}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50" />
                    <div className="absolute inset-0 w-4 h-4 bg-green-400 rounded-full animate-ping opacity-75" />
                  </div>
                  <div>
                    <p className="font-heading text-xs text-foreground mb-1">
                      HERO STATUS:
                    </p>
                    <p className="font-heading text-sm text-accent">
                      ACTIVE & READY
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};