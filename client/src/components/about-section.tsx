import { motion } from "framer-motion";
import profilePhoto from "@assets/image_1756117180734.png";

interface AboutSectionProps {
  setActiveTab: (tab: string) => void;
}

export default function AboutSection({ setActiveTab }: AboutSectionProps) {
  const stats = [
    { value: "20+", label: "Projects Completed", color: "text-blue-accent" },
    { value: "10+", label: "Years of Experience", color: "text-success" },
    { value: "6+", label: "Happy Clients", color: "text-warning" },
    { value: "15+", label: "Technologies", color: "text-blue-accent" },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-navy to-navy-light text-white relative overflow-hidden">
      {/* Programming Background Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Code Elements */}
        <motion.div
          className="absolute top-20 left-10 opacity-10 text-white font-mono text-sm"
          animate={{ 
            y: [-20, -60, -20],
            rotate: [0, 5, 0],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          {'def hello_world():\n    return "Hello World"'}
        </motion.div>
        
        <motion.div
          className="absolute top-1/3 right-16 opacity-10 text-cyan-300 font-mono text-xs"
          animate={{ 
            y: [0, -40, 0],
            x: [-10, 10, -10],
            opacity: [0.1, 0.25, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          {'class Developer:\n    def __init__(self, name="Mohamed"):'}
        </motion.div>
        
        <motion.div
          className="absolute bottom-1/3 left-1/4 opacity-10 text-green-300 font-mono text-sm"
          animate={{ 
            y: [10, -30, 10],
            rotate: [-2, 2, -2],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        >
          {'import React\nfrom django import models'}
        </motion.div>
        
        <motion.div
          className="absolute top-1/2 left-1/6 opacity-10 text-purple-300 font-mono text-xs"
          animate={{ 
            y: [-15, -45, -15],
            x: [5, -5, 5],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          {'if coding:\n    happiness += 1'}
        </motion.div>
        
        <motion.div
          className="absolute bottom-1/4 right-1/3 opacity-10 text-yellow-300 font-mono text-sm"
          animate={{ 
            y: [20, -20, 20],
            rotate: [1, -1, 1],
            opacity: [0.1, 0.25, 0.1]
          }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        >
          {'print("Building amazing apps")'}
        </motion.div>
        
        {/* Geometric Shapes */}
        <motion.div
          className="absolute top-1/4 right-20 w-20 h-20 border border-white/10 rotate-45"
          animate={{ 
            rotate: [45, 405, 45],
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        
        <motion.div
          className="absolute bottom-1/2 left-12 w-12 h-12 bg-blue-400/10 rounded-full"
          animate={{ 
            y: [0, -60, 0],
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        
        <motion.div
          className="absolute top-3/4 right-1/4 w-16 h-16 border-2 border-cyan-400/10 rounded-lg"
          animate={{ 
            rotate: [0, 360, 0],
            y: [-10, -50, -10],
            opacity: [0.1, 0.25, 0.1]
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        
        <motion.div
          className="absolute top-1/6 left-1/3 w-8 h-8 bg-green-400/10 transform rotate-45"
          animate={{ 
            rotate: [45, 405, 45],
            x: [-20, 20, -20],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6" data-testid="text-hero-title">
              Senior Full Stack <span className="text-blue-accent">Developer</span>
            </h1>
            <p className="text-xl mb-8 text-gray-300 leading-relaxed" data-testid="text-hero-description">
              Passionate about creating scalable web applications and delivering exceptional user experiences. 
              With 10+ years of experience in modern technologies and fluent in German, English, and Arabic.
            </p>
            <div className="flex space-x-4">
              <motion.button
                onClick={() => setActiveTab("skills")}
                className="bg-success hover:bg-green-600 px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-view-skills"
              >
                View Skills
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("projects")}
                className="bg-blue-accent hover:bg-blue-600 px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-view-projects"
              >
                View Projects
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("contact")}
                className="border border-white hover:bg-white hover:text-navy px-6 py-3 rounded-lg font-medium transition-all duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-get-in-touch"
              >
                Get In Touch
              </motion.button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Professional developer workspace with multiple monitors and code" 
              className="rounded-xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-300"
              data-testid="img-hero-workspace"
            />
          </motion.div>
        </div>
        
        {/* Personal Info Section */}
        <motion.div
          className="mt-20 bg-gradient-to-r from-blue-accent/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex flex-col items-center mb-8">
            <motion.div
              className="rounded-xl border-4 border-white/30 shadow-lg mb-4 overflow-hidden"
              style={{ width: '97px', height: '117px' }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              data-testid="img-profile-photo"
            >
              <img 
                src={profilePhoto}
                alt="Mohamed Wahby"
                className="object-cover object-center"
                style={{ width: '100px', height: '120px', transform: 'translateY(-4px)' }}
              />
            </motion.div>
            <h3 className="text-3xl font-bold text-center text-white" data-testid="text-personal-info-title">
              Personal Information
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              className="flex items-center p-4 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/15 transition-all duration-300"
              whileHover={{ scale: 1.02, y: -2 }}
              data-testid="card-nationality"
            >
              <div className="w-12 h-12 bg-emerald-500/30 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <span className="text-2xl">🏁</span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-emerald-200 text-sm uppercase tracking-wider mb-1" data-testid="text-nationality-label">
                  Nationalities
                </p>
                <p className="text-white text-lg font-medium" data-testid="text-nationality-value">
                  🇩🇪 German / 🇪🇬 Egyptian
                </p>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-center p-4 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/15 transition-all duration-300"
              whileHover={{ scale: 1.02, y: -2 }}
              data-testid="card-languages"
            >
              <div className="w-12 h-12 bg-cyan-500/30 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <span className="text-2xl">🌍</span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-cyan-200 text-sm uppercase tracking-wider mb-1" data-testid="text-languages-label">
                  Languages
                </p>
                <p className="text-white text-lg font-medium" data-testid="text-languages-value">
                  German, English, Arabic
                </p>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-center p-4 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/15 transition-all duration-300"
              whileHover={{ scale: 1.02, y: -2 }}
              data-testid="card-education"
            >
              <div className="w-12 h-12 bg-violet-500/30 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <span className="text-2xl">🎓</span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-violet-200 text-sm uppercase tracking-wider mb-1" data-testid="text-education-label">
                  Education
                </p>
                <p className="text-white text-lg font-medium" data-testid="text-education-value">
                  M.Sc. in Engineering (Germany)
                </p>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-center p-4 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/15 transition-all duration-300"
              whileHover={{ scale: 1.02, y: -2 }}
              data-testid="card-experience"
            >
              <div className="w-12 h-12 bg-orange-500/30 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <span className="text-2xl">💼</span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-orange-200 text-sm uppercase tracking-wider mb-1" data-testid="text-experience-label">
                  Experience
                </p>
                <p className="text-white text-lg font-medium" data-testid="text-experience-value">
                  10+ Years
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <motion.div
                className={`text-3xl font-bold ${stat.color}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                data-testid={`text-stat-value-${index}`}
              >
                {stat.value}
              </motion.div>
              <div className="text-gray-300" data-testid={`text-stat-label-${index}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
