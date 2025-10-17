import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import profilePhoto from "@assets/image_1756117180734.png";

interface AboutSectionProps {
  setActiveTab: (tab: string) => void;
}

export default function AboutSection({ setActiveTab }: AboutSectionProps) {
  const stats = [
    { value: "18+", label: "Projects Completed", color: "text-blue-accent" },
    { value: "10+", label: "Years of Experience", color: "text-success" },
    { value: "6+", label: "Satisfied Clients", color: "text-warning" },
    { value: "15+", label: "Technologies", color: "text-blue-accent" },
  ];

  const [displayText, setDisplayText] = useState("");
  const fullText = "while (coding) {\n    happiness++;\n}";
  
  useEffect(() => {
    let currentIndex = 0;
    let isDeleting = false;
    
    const typeWriter = () => {
      if (!isDeleting && currentIndex < fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex + 1));
        currentIndex++;
        setTimeout(typeWriter, 100);
      } else if (!isDeleting && currentIndex === fullText.length) {
        setTimeout(() => {
          isDeleting = true;
          typeWriter();
        }, 2000);
      } else if (isDeleting && currentIndex > 0) {
        setDisplayText(fullText.slice(0, currentIndex - 1));
        currentIndex--;
        setTimeout(typeWriter, 50);
      } else if (isDeleting && currentIndex === 0) {
        isDeleting = false;
        setTimeout(typeWriter, 500);
      }
    };
    
    typeWriter();
  }, []);

  return (
    <section className="min-h-screen bg-gradient-to-br from-navy to-navy-light text-white relative overflow-hidden">

      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 text-center lg:text-left" data-testid="text-hero-title">
              Senior Full Stack <span className="text-blue-accent">Developer</span>
            </h1>
            <p className="text-xl mb-8 text-gray-300 leading-relaxed text-center lg:text-left" data-testid="text-hero-description">
              Passionate about creating scalable web applications and delivering exceptional user experiences. 
              With 10+ years of experience in modern technologies and fluency in German, English, and Arabic.
            </p>
            
            {/* Personal Info - Mobile Only (before buttons) */}
            <motion.div
              className="lg:hidden mb-8 bg-gradient-to-r from-blue-accent/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="flex flex-col items-center mb-6">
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
                    alt="Mohamed Wahby, MSc."
                    className="object-cover object-center"
                    style={{ width: '100px', height: '120px', transform: 'translateY(-4px)' }}
                  />
                </motion.div>
                <h3 className="text-2xl font-bold text-center text-white" data-testid="text-personal-info-title">
                  Personal Information
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.div 
                  className="flex items-center p-3 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/15 transition-all duration-300"
                  whileHover={{ scale: 1.02, y: -2 }}
                  data-testid="card-nationality"
                >
                  <div className="w-10 h-10 bg-emerald-500/30 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-xl">🏁</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-emerald-200 text-xs uppercase tracking-wider mb-1" data-testid="text-nationality-label">
                      Nationalities
                    </p>
                    <p className="text-white text-sm font-medium" data-testid="text-nationality-value">
                      🇩🇪 German / 🇪🇬 Egyptian
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-center p-3 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/15 transition-all duration-300"
                  whileHover={{ scale: 1.02, y: -2 }}
                  data-testid="card-languages"
                >
                  <div className="w-10 h-10 bg-cyan-500/30 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-xl">🌍</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-cyan-200 text-xs uppercase tracking-wider mb-1" data-testid="text-languages-label">
                      Languages
                    </p>
                    <p className="text-white text-sm font-medium" data-testid="text-languages-value">
                      German, English, Arabic
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-center p-3 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/15 transition-all duration-300"
                  whileHover={{ scale: 1.02, y: -2 }}
                  data-testid="card-education"
                >
                  <div className="w-10 h-10 bg-violet-500/30 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-xl">🎓</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-violet-200 text-xs uppercase tracking-wider mb-1" data-testid="text-education-label">
                      Education
                    </p>
                    <p className="text-white text-sm font-medium" data-testid="text-education-value">
                      M.Sc. in Engineering (Germany)
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-center p-3 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/15 transition-all duration-300"
                  whileHover={{ scale: 1.02, y: -2 }}
                  data-testid="card-experience"
                >
                  <div className="w-10 h-10 bg-orange-500/30 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-xl">💼</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-orange-200 text-xs uppercase tracking-wider mb-1" data-testid="text-experience-label">
                      Experience
                    </p>
                    <p className="text-white text-sm font-medium" data-testid="text-experience-value">
                      10+ Years
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <motion.button
                onClick={() => setActiveTab("skills")}
                className="bg-success hover:bg-green-600 px-6 py-3 rounded-lg font-medium transition-colors duration-200 w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-view-skills"
              >
                View Skills
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("projects")}
                className="bg-blue-accent hover:bg-blue-600 px-6 py-3 rounded-lg font-medium transition-colors duration-200 w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-view-projects"
              >
                View Projects
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("timeline")}
                className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-medium transition-colors duration-200 w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-view-history"
              >
                View History
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("contact")}
                className="border border-white hover:bg-white hover:text-navy px-6 py-3 rounded-lg font-medium transition-all duration-200 w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-get-in-touch"
              >
                Get In Touch
              </motion.button>
            </div>
            
            {/* Typing Animation - Desktop Only */}
            <div className="hidden lg:block mt-8">
              <div className="text-green-400 font-mono text-sm opacity-70 whitespace-pre">
                {displayText}
                <span className="animate-pulse">|</span>
              </div>
            </div>
          </motion.div>
          
          {/* Workspace Image - Hidden on Mobile */}
          <div className="hidden lg:flex items-start justify-center lg:justify-start">
            <img 
              src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Professional developer workspace with multiple monitors and code" 
              className="rounded-xl shadow-2xl w-full h-auto hover:scale-105 transition-transform duration-300"
              data-testid="img-hero-workspace"
            />
          </div>
        </div>
        
        {/* Personal Info Section - Desktop Only */}
        <motion.div
          className="hidden lg:block mt-20 bg-gradient-to-r from-blue-accent/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-2xl"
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
                alt="Mohamed Wahby, MSc."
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

        {/* Typing Animation - Mobile Only (after stats) */}
        <div className="lg:hidden mt-8 text-center">
          <div className="text-green-400 font-mono text-sm opacity-70 whitespace-pre">
            {displayText}
            <span className="animate-pulse">|</span>
          </div>
        </div>
      </div>
    </section>
  );
}
