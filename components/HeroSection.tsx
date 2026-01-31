import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Github, Linkedin, FileText, ChevronDown, Zap, Shield, Code } from "lucide-react";
import { useEffect } from "react";
import { portfolioService } from "../utils/portfolio-service";

export const HeroSection = () => {
  useEffect(() => {
    // Track page visit
    portfolioService.trackPageVisit('home');
  }, []);

  return (
    <section className="min-h-screen relative flex items-center justify-center hero-marvel overflow-hidden">
      {/* Energy overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/10 to-background/30" />
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="space-y-8"
        >
          <motion.div 
            className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* Main Name */}
            <div className="text-center lg:text-left">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl xl:text-8xl text-foreground mb-4 tracking-wider">
                <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  NITISH
                </span>
                <span className="block text-accent text-4xl sm:text-5xl lg:text-6xl xl:text-7xl" style={{ textShadow: '0 0 30px #ffd700' }}>
                  VELLANKI
                </span>
              </h1>
            </div>

            {/* Hero Status - Now beside the name */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex justify-center lg:justify-start"
            >
              <div className="speech-bubble">
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-primary" />
                  <span className="text-lg">HERO STATUS: ACTIVE</span>
                  <Shield className="w-5 h-5 text-secondary" />
                </div>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <div className="hexagon mx-auto relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <Code className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <h2 className="font-heading text-xl sm:text-2xl lg:text-4xl text-secondary mb-4 tracking-widest">
              AI & DATA SUPERHERO
            </h2>
            
            <div className="w-32 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full" />
          </motion.div>
          
          <motion.p 
            className="font-body text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            Wielding the power of{" "}
            <span className="text-accent font-heading font-bold">ARTIFICIAL INTELLIGENCE</span>{" "}
            and{" "}
            <span className="text-primary font-heading font-bold">MULTI-AGENT SYSTEMS</span>{" "}
            to protect the digital universe and create solutions that save the day!
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
          >
            <Button 
              size="lg" 
              className="hero-btn px-10 py-4 text-lg font-heading energy-glow"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="flex items-center">
                VIEW MISSIONS
                <motion.div
                  className="ml-3"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Zap className="w-5 h-5" />
                </motion.div>
              </span>
            </Button>
            
            <div className="flex gap-4">
              <Button 
                size="lg" 
                variant="outline" 
                className="hologram border-2 border-accent/50 text-foreground hover:bg-accent/20 hover:border-accent px-6 py-4 transition-all duration-300 hover:scale-105 font-heading"
                onClick={() => window.open('https://github.com/Nitish2006', '_blank')}
              >
                <Github className="w-5 h-5 mr-2" />
                CODE VAULT
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="hologram border-2 border-secondary/50 text-foreground hover:bg-secondary/20 hover:border-secondary px-6 py-4 transition-all duration-300 hover:scale-105 font-heading"
                onClick={() => window.open('https://www.linkedin.com/in/vellanki-nitish-bala-souri-raj-0377b0368', '_blank')}
              >
                <Linkedin className="w-5 h-5 mr-2" />
                NETWORK
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="hologram border-2 border-primary/50 text-foreground hover:bg-primary/20 hover:border-primary px-6 py-4 transition-all duration-300 hover:scale-105 font-heading"
                onClick={() => window.open('https://nitishvellanki.tiiny.site', '_blank')}
              >
                <FileText className="w-5 h-5 mr-2" />
                DOSSIER
              </Button>
            </div>
          </motion.div>

          {/* Power Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16"
          >
            {[
              { label: "AI MASTERY", value: "95%" },
              { label: "CODE POWER", value: "90%" },
              { label: "INNOVATION", value: "100%" }
            ].map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className="comic-panel p-4 rounded-lg">
                  <div className="text-2xl font-heading text-accent mb-2">{stat.value}</div>
                  <div className="text-xs font-heading text-muted-foreground uppercase tracking-widest">
                    {stat.label}
                  </div>
                  <div className="power-level mt-2" />
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div 
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 marvel-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <div 
          className="flex flex-col items-center cursor-pointer group"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-muted-foreground text-sm mb-2 group-hover:text-accent transition-colors duration-300 font-heading tracking-wide">
            DISCOVER THE ORIGIN
          </span>
          <ChevronDown className="w-8 h-8 text-accent group-hover:scale-110 transition-transform duration-300" />
        </div>
      </motion.div>
    </section>
  );
};