import { motion } from "framer-motion";
import { Home } from "lucide-react";

interface TimelineSectionProps {
  setActiveTab: (tab: string) => void;
}

export default function TimelineSection({ setActiveTab }: TimelineSectionProps) {
  const timelineItems = [
    {
      title: "Senior Full-Stack Developer (Freelancer)",
      company: "Various Companies",
      period: "2025 - Present",
      description: "Providing freelance software development services to various clients, delivering custom web applications, e-commerce solutions, and full-stack development projects. Specializing in modern technologies to meet diverse client requirements.",
      color: "bg-gradient-to-r from-purple-600 to-indigo-600",
      side: "left"
    },
    {
      title: "Full-Stack Developer → Senior",
      company: "Fachmedien Otto-Schmidt KG, Germany",
      period: "2021 - 2025",
      description: (
        <>
          Developed and managed the E-Shop{" "}
          <a 
            href="https://www.fachmedien.de" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-300 hover:text-blue-100 underline"
          >
            www.fachmedien.de
          </a>{" "}
          using .NET Core, C#, JavaScript, jQuery, Bootstrap, etc., ensuring responsive and accessible design. Advanced from junior to senior, developing comprehensive internal tools, web services, and REST/SOAP APIs using Django and Python. Implemented data processing solutions with XSLT, XML, and various web technologies to support online publishing operations. Utilized modern development tools including Visual Studio, Git, SVN, and Azure DevOps.
        </>
      ),
      color: "bg-gradient-to-r from-blue-600 to-cyan-600",
      side: "right"
    },
    {
      title: "Software Developer & Tester",
      company: "dSPACE GmbH, Germany",
      period: "2018 - 2020",
      description: "Specialized in autonomous driving technology, developing cutting-edge Python tools for test automation and data management. Led testing initiatives for autonomous vehicle systems and created robust data processing solutions.",
      color: "bg-gradient-to-r from-emerald-500 to-teal-500",
      side: "left"
    },
    {
      title: "IT / Telecom Engineer",
      company: "Xceedcc",
      period: "2014 - 2015",
      description: "Started my professional career working on IT and telecommunications systems. Gained foundational experience in network infrastructure and system administration.",
      color: "bg-gradient-to-r from-orange-500 to-amber-500",
      side: "right"
    },
    {
      title: "Various Internships",
      company: "Multiple Organizations",
      period: "2010 - 2014",
      description: "Gained diverse experience through various internships, building foundational skills and exploring different aspects of technology and engineering.",
      color: "bg-gradient-to-r from-slate-500 to-gray-500",
      side: "left"
    }
  ];

  return (
    <section className="min-h-screen bg-white py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
          className="text-center mb-10 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-3 md:mb-4" data-testid="text-timeline-title">Career Timeline</h2>
          <p className="text-lg md:text-xl text-gray-600" data-testid="text-timeline-subtitle">My professional journey and key milestones</p>
        </motion.div>
        
        <div className="relative">
          {/* Timeline line - hidden on mobile, shown on md+ */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-accent h-full"></div>
          {/* Timeline line for mobile - left aligned */}
          <div className="md:hidden absolute left-4 w-0.5 bg-blue-accent h-full"></div>
          
          {/* Timeline items */}
          <div className="space-y-8 md:space-y-12">
            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                className="relative flex items-center"
                initial={{ opacity: 0, x: item.side === "left" ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                {/* Mobile layout - all items aligned left */}
                <div className="md:hidden flex items-start w-full pl-10">
                  <div className={`absolute left-4 transform -translate-x-1/2 w-3 h-3 ${item.color} rounded-full border-2 border-white z-10`}></div>
                  <motion.div
                    className="bg-gray-50 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 w-full"
                    whileHover={{ y: -2 }}
                    data-testid={`card-timeline-${index}`}
                  >
                    <h3 className="text-lg font-semibold text-navy mb-2 leading-tight" data-testid={`text-timeline-title-${index}`}>
                      {item.title}
                    </h3>
                    <p className={`text-sm font-medium mb-2 ${item.color === "bg-blue-accent" ? "text-blue-accent" : item.color === "bg-success" ? "text-success" : item.color === "bg-warning" ? "text-warning" : "text-gray-600"}`} data-testid={`text-timeline-company-${index}`}>
                      {item.company}
                    </p>
                    <p className="text-sm text-gray-600 mb-3" data-testid={`text-timeline-period-${index}`}>
                      {item.period}
                    </p>
                    <p className="text-sm text-gray-700 leading-relaxed" data-testid={`text-timeline-description-${index}`}>
                      {item.description}
                    </p>
                  </motion.div>
                </div>

                {/* Desktop layout - alternating left/right */}
                {item.side === "left" ? (
                  <div className="hidden md:flex items-center w-full">
                    <div className="flex-1 pr-8 text-left">
                      <motion.div
                        className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                        whileHover={{ y: -2 }}
                        data-testid={`card-timeline-${index}`}
                      >
                        <h3 className="text-xl font-semibold text-navy mb-2" data-testid={`text-timeline-title-${index}`}>
                          {item.title}
                        </h3>
                        <p className={`font-medium mb-2 ${item.color === "bg-blue-accent" ? "text-blue-accent" : item.color === "bg-success" ? "text-success" : item.color === "bg-warning" ? "text-warning" : "text-gray-600"}`} data-testid={`text-timeline-company-${index}`}>
                          {item.company}
                        </p>
                        <p className="text-gray-600 mb-3" data-testid={`text-timeline-period-${index}`}>
                          {item.period}
                        </p>
                        <p className="text-gray-700" data-testid={`text-timeline-description-${index}`}>
                          {item.description}
                        </p>
                      </motion.div>
                    </div>
                    <div className={`absolute left-1/2 transform -translate-x-1/2 w-4 h-4 ${item.color} rounded-full border-4 border-white`}></div>
                    <div className="flex-1 pl-8"></div>
                  </div>
                ) : (
                  <div className="hidden md:flex items-center w-full">
                    <div className="flex-1 pr-8"></div>
                    <div className={`absolute left-1/2 transform -translate-x-1/2 w-4 h-4 ${item.color} rounded-full border-4 border-white`}></div>
                    <div className="flex-1 pl-8">
                      <motion.div
                        className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                        whileHover={{ y: -2 }}
                        data-testid={`card-timeline-${index}`}
                      >
                        <h3 className="text-xl font-semibold text-navy mb-2" data-testid={`text-timeline-title-${index}`}>
                          {item.title}
                        </h3>
                        <p className={`font-medium mb-2 ${item.color === "bg-blue-accent" ? "text-blue-accent" : item.color === "bg-success" ? "text-success" : item.color === "bg-warning" ? "text-warning" : "text-gray-600"}`} data-testid={`text-timeline-company-${index}`}>
                          {item.company}
                        </p>
                        <p className="text-gray-600 mb-3" data-testid={`text-timeline-period-${index}`}>
                          {item.period}
                        </p>
                        <p className="text-gray-700" data-testid={`text-timeline-description-${index}`}>
                          {item.description}
                        </p>
                      </motion.div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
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
