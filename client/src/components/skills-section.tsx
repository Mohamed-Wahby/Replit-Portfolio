import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Home } from "lucide-react";
import githubIcon from "@assets/image_1756221010996.png";
import azureDevOpsIcon from "@assets/image_1756221179846.png";
import visualStudioIcon from "@assets/image_1756295985596.png";
import soapUIIcon from "@assets/image_1756296115348.png";
import svnIcon from "@assets/image_1756296505318.png";
import gitIcon from "@assets/image_1756296617574.png";
import pycharmIcon from "@assets/image_1756296721618.png";
import ssmsIcon from "@assets/image_1756296990497.png";
import oxygenXMLIcon from "@assets/image_1756297467572.png";
import sqliteBrowserIcon from "@assets/image_1756297993226.png";
import awsEc2Icon from "@assets/image_1756300378927.png";

interface SkillsSectionProps {
  setActiveTab: (tab: string) => void;
}

export default function SkillsSection({ setActiveTab }: SkillsSectionProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const technicalSkills = [
    { name: ".Net Core / C#", percentage: 95, color: "bg-gradient-to-r from-blue-600 to-indigo-600" },
    { name: "Django / Python / Unit-Testing", percentage: 90, color: "bg-gradient-to-r from-green-600 to-emerald-600" },
    { name: "Entity Framework / LINQ / SQL / Databases", percentage: 90, color: "bg-gradient-to-r from-purple-600 to-violet-600" },
    { name: "HTML / Bootstrap / CSS / SCSS / DevExtreme", percentage: 88, color: "bg-gradient-to-r from-orange-500 to-red-500" },
    { name: "JavaScript / jQuery / Ajax", percentage: 85, color: "bg-gradient-to-r from-yellow-500 to-orange-500" },
    { name: "REST / SOAP", percentage: 85, color: "bg-gradient-to-r from-teal-500 to-cyan-500" },
    { name: "XSLT / DTD / XML / XPath", percentage: 80, color: "bg-gradient-to-r from-indigo-500 to-purple-500" },
    { name: "Others: RegEx / Cron / Windows Batch / Matlab", percentage: 70, color: "bg-gradient-to-r from-gray-500 to-slate-500" },
    { name: "Others in the Software sector", percentage: 50, color: "bg-gradient-to-r from-rose-400 to-pink-400" },
    { name: "Others in the IT / Telecom sectors", percentage: 40, color: "bg-gradient-to-r from-slate-400 to-gray-400" },
  ];

  const tools = [
    { name: "GitHub", icon: githubIcon, isImage: true },
    { name: "Azure DevOps", icon: azureDevOpsIcon, isImage: true },
    { name: "Visual Studio", icon: visualStudioIcon, isImage: true },
    { name: "PyCharm", icon: pycharmIcon, isImage: true },
    { name: "SVN", icon: svnIcon, isImage: true },
    { name: "GIT", icon: gitIcon, isImage: true },
    { name: "SQL Server (SSMS)", icon: ssmsIcon, isImage: true },
    { name: "DB Browser for SQLite", icon: sqliteBrowserIcon, isImage: true },
    { name: "Oxygen XML Editor", icon: oxygenXMLIcon, isImage: true },
    { name: "SoapUI", icon: soapUIIcon, isImage: true },
    { name: "AWS EC2", icon: awsEc2Icon, isImage: true },
  ];

  const softSkills = [
    "Independence", "Self/Quick Learning", "Problem Solving", 
    "Communication", "Documentation", "Adaptability", "Flexibility", 
    "Agile/Scrum", "Multilingual", "Multinational"
  ];

  const languages = [
    { name: "Arabic (Egypt)", level: "Native", flag: "🇪🇬" },
    { name: "English", level: "Fluent", flag: "🇬🇧" },
    { name: "German", level: "Fluent", flag: "🇩🇪" }
  ];

  const skillColors = [
    "bg-blue-accent", "bg-success", "bg-warning", 
    "bg-purple-500", "bg-red-500", "bg-indigo-500", "bg-teal-500", 
    "bg-pink-500", "bg-cyan-500", "bg-emerald-500"
  ];

  return (
    <section className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Home Button */}
        <motion.button
          onClick={() => setActiveTab("about")}
          className="md:hidden flex items-center gap-2 text-navy hover:text-blue-accent mb-6 font-medium"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          data-testid="button-home-mobile"
        >
          <Home size={20} />
          <span>Home</span>
        </motion.button>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-navy mb-4" data-testid="text-skills-title">Skills & Expertise</h2>
          <p className="text-xl text-gray-600" data-testid="text-skills-subtitle">Technologies and tools I work with</p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Technical Skills & Soft Skills */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-navy mb-6" data-testid="text-technical-skills-title">Technical Skills</h3>
            <div className="space-y-6 mb-8">
              {technicalSkills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-navy" data-testid={`text-skill-name-${index}`}>{skill.name}</span>
                    <span className="font-medium text-navy" data-testid={`text-skill-percentage-${index}`}>
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <motion.div
                      className={`${skill.color} h-3 rounded-full`}
                      initial={{ width: 0 }}
                      animate={{ width: isVisible ? `${skill.percentage}%` : 0 }}
                      transition={{ duration: 2, delay: index * 0.2 }}
                      data-testid={`bar-skill-${index}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Soft Skills */}
            <h4 className="text-xl font-semibold text-navy mb-4" data-testid="text-soft-skills-title">Soft Skills</h4>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill, index) => (
                <motion.span
                  key={index}
                  className={`px-4 py-2 ${skillColors[index]} text-white rounded-full text-sm font-medium`}
                  whileHover={{ scale: 1.05 }}
                  data-testid={`tag-soft-skill-${index}`}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
          
          {/* Tools & Platforms */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-navy mb-6" data-testid="text-tools-title">Tools & Platforms</h3>
            
            {/* Technology Icons Grid */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {tools.map((tool, index) => (
                <motion.div
                  key={index}
                  className="text-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  whileHover={{ y: -2, scale: 1.05 }}
                  data-testid={`card-tool-${index}`}
                >
                  <div className="mb-2 flex justify-center items-center h-12">
                    {tool.isImage ? (
                      <img 
                        src={tool.icon} 
                        alt={tool.name} 
                        className="h-10 w-10 object-contain"
                        data-testid={`img-tool-icon-${index}`}
                      />
                    ) : (
                      <span className="text-4xl">{tool.icon}</span>
                    )}
                  </div>
                  <p className="font-medium text-navy" data-testid={`text-tool-name-${index}`}>{tool.name}</p>
                </motion.div>
              ))}
            </div>
            
            {/* Languages */}
            <h4 className="text-xl font-semibold text-navy mb-4" data-testid="text-languages-title">Languages</h4>
            <div className="space-y-3">
              {languages.map((language, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{language.flag}</span>
                    <span className="font-medium text-navy" data-testid={`text-language-name-${index}`}>{language.name}</span>
                  </div>
                  <span className="text-sm text-gray-600 font-medium" data-testid={`text-language-level-${index}`}>{language.level}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        
        {/* Mobile Home Button - Bottom */}
        <motion.button
          onClick={() => setActiveTab("about")}
          className="md:hidden flex items-center gap-2 text-navy hover:text-blue-accent mt-12 font-medium mx-auto"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          data-testid="button-home-mobile-bottom"
        >
          <Home size={20} />
          <span>Home</span>
        </motion.button>
      </div>
    </section>
  );
}
