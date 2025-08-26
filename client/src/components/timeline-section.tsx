import { motion } from "framer-motion";

export default function TimelineSection() {
  const timelineItems = [
    {
      title: "Senior Full-Stack Software Developer",
      company: "Fachmedien Otto-Schmidt KG, Germany",
      period: "2023 - 2025",
      description: (
        <>
          Led development and management of the E-Shop{" "}
          <a 
            href="https://www.fachmedien.de" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-300 hover:text-blue-100 underline"
          >
            www.fachmedien.de
          </a>{" "}
          using .NET Core, C#, JavaScript, jQuery, and Bootstrap, ensuring responsive and accessible design. Developed comprehensive internal tools, web services, and REST/SOAP APIs using Django and Python. Implemented data processing solutions with XSLT, XML, and various web technologies to support online publishing operations.
        </>
      ),
      color: "bg-blue-accent",
      side: "left"
    },
    {
      title: "Full-Stack Software Developer",
      company: "Fachmedien Otto-Schmidt KG, Germany",
      period: "2021 - 2023",
      description: (
        <>
          Contributed to development and management of the E-Shop{" "}
          <a 
            href="https://www.fachmedien.de" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-300 hover:text-blue-100 underline"
          >
            www.fachmedien.de
          </a>{" "}
          using .NET Core, C#, and JavaScript technologies. Developed various internal tools and web services using Django, Bootstrap, and XSLT for data processing workflows. Utilized modern development tools including Visual Studio, Git, and Azure DevOps.
        </>
      ),
      color: "bg-success",
      side: "right"
    },
    {
      title: "Software Developer & Tester",
      company: "dSPACE GmbH, Germany",
      period: "2018 - 2020",
      description: "Specialized in autonomous driving technology, developing cutting-edge Python tools for test automation and data management. Led testing initiatives for autonomous vehicle systems and created robust data processing solutions.",
      color: "bg-warning",
      side: "left"
    },
    {
      title: "IT / Telecom Engineer",
      company: "Xceedcc",
      period: "2014 - 2015",
      description: "Started my professional career working on IT and telecommunications systems. Gained foundational experience in network infrastructure and system administration.",
      color: "bg-gray-400",
      side: "right"
    },
    {
      title: "Various Internships",
      company: "Multiple Organizations",
      period: "2010 - 2014",
      description: "Gained diverse experience through various internships, building foundational skills and exploring different aspects of technology and engineering.",
      color: "bg-gray-300",
      side: "left"
    }
  ];

  return (
    <section className="min-h-screen bg-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-navy mb-4" data-testid="text-timeline-title">Career Timeline</h2>
          <p className="text-xl text-gray-600" data-testid="text-timeline-subtitle">My professional journey and key milestones</p>
        </motion.div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-accent h-full"></div>
          
          {/* Timeline items */}
          <div className="space-y-12">
            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                className="relative flex items-center"
                initial={{ opacity: 0, x: item.side === "left" ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                {item.side === "left" ? (
                  <>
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
                  </>
                ) : (
                  <>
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
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
