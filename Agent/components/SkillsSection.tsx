import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { 
  Code, 
  Database, 
  Wrench, 
  BookOpen,
  Brain,
  BarChart3,
  Globe,
  Server,
  Zap,
  Shield
} from "lucide-react";

const superPowers = [
  {
    title: "Programming Arsenal",
    icon: Code,
    description: "Master of multiple coding languages",
    skills: [
      { name: "Python", level: 90, color: "from-accent to-yellow-500" },
      { name: "JavaScript", level: 85, color: "from-primary to-red-500" },
      { name: "Java", level: 80, color: "from-secondary to-blue-500" },
      { name: "SQL", level: 88, color: "from-accent to-orange-500" },
      { name: "C", level: 75, color: "from-primary to-pink-500" },
      { name: "HTML/CSS", level: 85, color: "from-secondary to-cyan-500" }
    ],
    bgGradient: "from-blue-600/20 to-cyan-600/20"
  },
  {
    title: "AI Mystical Arts",
    icon: Brain,
    description: "Wielder of artificial intelligence",
    skills: [
      { name: "Multi-Agent Systems", level: 92, color: "from-accent to-yellow-500" },
      { name: "Prompt Engineering", level: 95, color: "from-primary to-red-500" },
      { name: "AI Agents", level: 88, color: "from-secondary to-blue-500" },
      { name: "Data Analysis", level: 90, color: "from-accent to-orange-500" }
    ],
    bgGradient: "from-purple-600/20 to-pink-600/20"
  },
  {
    title: "Tech Libraries",
    icon: BookOpen,
    description: "Guardian of powerful frameworks",
    skills: [
      { name: "Pandas", level: 90, color: "from-accent to-yellow-500" },
      { name: "NumPy", level: 88, color: "from-primary to-red-500" },
      { name: "Scikit-Learn", level: 85, color: "from-secondary to-blue-500" },
      { name: "React", level: 82, color: "from-accent to-orange-500" },
      { name: "Node.js", level: 80, color: "from-primary to-pink-500" }
    ],
    bgGradient: "from-green-600/20 to-emerald-600/20"
  },
  {
    title: "Hero Utilities",
    icon: Wrench,
    description: "Master of development tools",
    skills: [
      { name: "Git", level: 88, color: "from-accent to-yellow-500" },
      { name: "Firebase", level: 85, color: "from-primary to-red-500" },
      { name: "Supabase", level: 80, color: "from-secondary to-blue-500" },
      { name: "PowerBI", level: 82, color: "from-accent to-orange-500" },
      { name: "VS Code", level: 95, color: "from-primary to-pink-500" }
    ],
    bgGradient: "from-orange-600/20 to-red-600/20"
  },
  {
    title: "Data Superpowers",
    icon: BarChart3,
    description: "Commander of data insights",
    skills: [
      { name: "Data Visualization", level: 90, color: "from-accent to-yellow-500" },
      { name: "Statistical Analysis", level: 85, color: "from-primary to-red-500" },
      { name: "Predictive Modeling", level: 82, color: "from-secondary to-blue-500" }
    ],
    bgGradient: "from-indigo-600/20 to-purple-600/20"
  },
  {
    title: "Cloud Powers",
    icon: Server,
    description: "Protector of digital realms",
    skills: [
      { name: "AWS", level: 78, color: "from-accent to-yellow-500" },
      { name: "MongoDB", level: 80, color: "from-primary to-red-500" },
      { name: "Version Control", level: 85, color: "from-secondary to-blue-500" }
    ],
    bgGradient: "from-teal-600/20 to-blue-600/20"
  }
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-32 px-4 sm:px-6 lg:px-8 relative section-marvel-blue">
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
            ⚡ POWER ANALYSIS ⚡
          </Badge>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-7xl text-foreground mb-6 tracking-wider">
            SUPERHERO <span className="text-primary">ABILITIES</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mb-6" />
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Each power has been forged through countless battles against bugs, strengthened by heroic training, 
            and perfected to protect the digital universe from chaos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {superPowers.map((power, index) => {
            const IconComponent = power.icon;
            return (
              <motion.div
                key={power.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="h-full"
              >
                <Card className={`comic-panel energy-glow h-full group bg-gradient-to-br ${power.bgGradient}`}>
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      {/* Power Header */}
                      <div className="text-center space-y-4">
                        <div className="relative mx-auto w-20 h-20">
                          <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full animate-pulse opacity-30" />
                          <div className="relative w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border-2 border-accent">
                            <IconComponent className="w-10 h-10 text-white" />
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="font-heading text-xl text-foreground group-hover:text-accent transition-colors duration-300 mb-2">
                            {power.title}
                          </h3>
                          <p className="text-sm text-muted-foreground font-body">
                            {power.description}
                          </p>
                        </div>
                      </div>
                      
                      {/* Power Levels */}
                      <div className="space-y-4">
                        {power.skills.map((skill, skillIndex) => (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: (index * 0.1) + (skillIndex * 0.05) }}
                            viewport={{ once: true }}
                            className="space-y-3"
                          >
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-heading text-foreground tracking-wide">
                                {skill.name}
                              </span>
                              <div className="flex items-center space-x-2">
                                <Zap className="w-3 h-3 text-accent" />
                                <span className="text-xs text-accent font-heading">
                                  {skill.level}%
                                </span>
                              </div>
                            </div>
                            <div className="relative">
                              <div className="power-level h-3 bg-muted rounded-full overflow-hidden">
                                <motion.div
                                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${skill.level}%` }}
                                  transition={{ duration: 1, delay: (index * 0.1) + (skillIndex * 0.1) }}
                                  viewport={{ once: true }}
                                />
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Powers */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="comic-panel p-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Shield className="w-6 h-6 text-secondary" />
              <p className="text-muted-foreground font-heading text-lg tracking-wide">ADDITIONAL HEROIC ABILITIES</p>
              <Shield className="w-6 h-6 text-secondary" />
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {["Problem-Solving Skills", "No-Code", "Docker", "Communication Skills"].map((tech, index) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, y: -2 }}
                >
                  <Badge 
                    variant="outline" 
                    className="hologram border-accent/30 text-muted-foreground hover:text-accent hover:border-accent/60 transition-all duration-300 px-4 py-2 font-heading"
                  >
                    {tech}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};