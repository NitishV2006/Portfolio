import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Mail, Phone, Linkedin, Github, Send, MapPin, Shield, Zap, Target, Satellite, CheckCircle, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { portfolioService } from "../utils/portfolio-service";

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await portfolioService.submitContactForm({
        name: formData.name,
        email: formData.email,
        message: formData.message,
        heroName: `Agent ${formData.name}`,
        mission: 'Portfolio Inquiry'
      });

      setSubmitStatus({
        type: 'success',
        message: response.message || 'Mission brief transmitted successfully! I\'ll respond within 24 hours.'
      });
      
      // Log email status for debugging
      if (response.emailSent) {
        console.log('✅ Email notification sent successfully');
      } else {
        console.log('⚠️ Form submitted but email notification failed - message stored securely');
      }
      
      // Reset form
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Contact form submission error:', error);
      setSubmitStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Failed to transmit mission brief. Please try again or use direct communication channels.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    // Track page visit
    portfolioService.trackPageVisit('contact');
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const communicationChannels = [
    {
      icon: Mail,
      codename: "SECURE EMAIL",
      frequency: "nitishvellanki@gmail.com",
      href: "mailto:nitishvellanki@gmail.com",
      energyColor: "from-secondary to-accent",
      description: "Primary communication channel"
    },
    {
      icon: Phone,
      codename: "EMERGENCY LINE",
      frequency: "+91 7013300517",
      href: "tel:+917013300517",
      energyColor: "from-accent to-primary",
      description: "Direct hero hotline"
    },
    {
      icon: Linkedin,
      codename: "PROFESSIONAL NETWORK",
      frequency: "Connect with me",
      href: "https://www.linkedin.com/in/vellanki-nitish-bala-souri-raj-0377b0368",
      energyColor: "from-primary to-secondary",
      description: "Strategic alliance platform"
    },
    {
      icon: Github,
      codename: "CODE VAULT ACCESS",
      frequency: "View my arsenal",
      href: "https://github.com/Nitish2006",
      energyColor: "from-secondary to-primary",
      description: "Source code repository"
    }
  ];

  return (
    <section id="contact" className="py-32 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-background via-card to-black">
      
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(220,20,60,0.1)_0%,transparent_50%),radial-gradient(circle_at_70%_80%,rgba(25,118,210,0.1)_0%,transparent_50%)]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <Badge 
            variant="outline" 
            className="hologram border-accent/50 text-accent mb-6 px-6 py-3 font-comic text-lg"
          >
            📡 COMMUNICATION CENTER 📡
          </Badge>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-7xl text-foreground mb-6 tracking-wider">
            ASSEMBLE THE <span className="text-accent">TEAM</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mb-6" />
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to embark on the next digital mission? Let's unite our powers and create solutions that 
            will protect and empower the technological future. <span className="text-accent font-heading font-bold">THE WORLD NEEDS HEROES LIKE US!</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Communication Hub */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="comic-panel p-8 energy-glow">
              <div className="flex items-center space-x-3 mb-6">
                <Satellite className="w-6 h-6 text-accent" />
                <h3 className="font-heading text-2xl text-foreground">
                  COMMUNICATION HUB
                </h3>
              </div>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                Every great mission begins with communication. Whether you need an AI ally, 
                a data science partner, or a full-stack hero for your next project, 
                I'm ready to join your squad and save the digital day!
              </p>
              
              {/* Hero Status */}
              <div className="hologram p-4 rounded-lg mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                    <span className="font-heading text-sm text-foreground">HERO STATUS:</span>
                  </div>
                  <Badge className="bg-accent/90 text-accent-foreground font-heading">
                    ACTIVE & READY
                  </Badge>
                </div>
              </div>
            </div>

            {/* Communication Channels */}
            <div className="space-y-4">
              {communicationChannels.map((channel, index) => {
                const IconComponent = channel.icon;
                return (
                  <motion.div
                    key={channel.codename}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <a
                      href={channel.href}
                      target={channel.href.startsWith('http') ? '_blank' : undefined}
                      rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="block"
                    >
                      <Card className="comic-panel bg-gradient-to-r from-card/80 to-muted/60 border-2 border-primary/30 hover:border-accent/60 transition-all duration-500 group-hover:scale-105 energy-glow">
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4">
                            <div className={`w-14 h-14 bg-gradient-to-br ${channel.energyColor} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border-2 border-accent/30`}>
                              <IconComponent className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-heading text-foreground group-hover:text-accent transition-colors duration-300 mb-1">
                                {channel.codename}
                              </h4>
                              <p className="text-accent font-heading text-sm mb-1">
                                {channel.frequency}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {channel.description}
                              </p>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Zap className="w-4 h-4 text-accent animate-pulse" />
                              <span className="text-xs font-heading text-accent">ACTIVE</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </a>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Mission Brief Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="comic-panel energy-glow bg-gradient-to-br from-card/90 to-muted/70 border-2 border-accent/30">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Target className="w-6 h-6 text-primary" />
                  <CardTitle className="font-heading text-2xl text-foreground">
                    MISSION BRIEF
                  </CardTitle>
                </div>
                <p className="text-muted-foreground font-body">
                  Submit your mission parameters and I'll respond within 24 hours!
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-heading text-foreground">AGENT NAME</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your heroic name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="hologram border-accent/30 bg-input-background text-foreground placeholder:text-muted-foreground focus:border-accent focus:ring-ring font-body"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-heading text-foreground">COMMUNICATION FREQUENCY</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your.signal@herobase.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="hologram border-accent/30 bg-input-background text-foreground placeholder:text-muted-foreground focus:border-accent focus:ring-ring font-body"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="font-heading text-foreground">MISSION DETAILS</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Describe your mission objectives, challenges to overcome, and how we can unite our powers to save the day..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="hologram border-accent/30 bg-input-background text-foreground placeholder:text-muted-foreground focus:border-accent focus:ring-ring resize-none font-body"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full hero-btn py-4 font-heading text-lg energy-glow disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 mr-3 animate-spin border-2 border-white border-t-transparent rounded-full" />
                        TRANSMITTING...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-3" />
                        TRANSMIT MISSION BRIEF
                      </>
                    )}
                  </Button>

                  {/* Status Message */}
                  {submitStatus.type && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`hologram p-4 rounded-lg mt-4 ${
                        submitStatus.type === 'success' 
                          ? 'bg-green-900/20 border border-green-500/30' 
                          : 'bg-red-900/20 border border-red-500/30'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        {submitStatus.type === 'success' ? (
                          <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                        )}
                        <p className={`text-sm font-body ${
                          submitStatus.type === 'success' ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {submitStatus.message}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </form>

                {/* Security Notice */}
                <div className="hologram p-4 rounded-lg mt-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <Shield className="w-4 h-4 text-secondary" />
                    <span className="font-heading text-sm text-secondary">SECURE TRANSMISSION</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    All communications are encrypted and protected by superhero-grade security protocols.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-20 pt-8 border-t border-border"
        >
          <div className="comic-panel p-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Shield className="w-5 h-5 text-accent" />
              <p className="font-heading text-muted-foreground">
                © 2025 NITISH.DEV - AI SUPERHERO PORTFOLIO
              </p>
              <Shield className="w-5 h-5 text-accent" />
            </div>
            <p className="text-xs text-muted-foreground">
              Forged with React, Motion, and superhuman dedication to protecting the digital universe.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};