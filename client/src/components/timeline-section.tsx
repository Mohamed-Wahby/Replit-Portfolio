import { motion } from "framer-motion";

export default function TimelineSection() {
  const timelineItems = [
    {
      title: "Senior Full Stack Developer",
      company: "TechCorp Solutions",
      period: "2022 - Present",
      description: "Leading development of enterprise applications using React, Node.js, and AWS. Mentoring junior developers and architecting scalable solutions.",
      color: "bg-blue-accent",
      side: "left"
    },
    {
      title: "Full Stack Developer",
      company: "StartupXYZ",
      period: "2020 - 2022",
      description: "Developed and maintained web applications using MERN stack. Improved application performance by 40% and implemented CI/CD pipelines.",
      color: "bg-success",
      side: "right"
    },
    {
      title: "Software Developer & Tester",
      company: "dSPACE GmbH",
      period: "2018 - 2020",
      description: "Specialized in autonomous driving technology in Germany, developing cutting-edge Python tools for test automation and data management. Led testing initiatives for autonomous vehicle systems and created robust data processing solutions.",
      color: "bg-warning",
      side: "left"
    },
    {
      title: "IT / Telecom Engineer",
      company: "Xceedcc",
      period: "2014 - 2015",
      description: "Started my professional career in Egypt, working on IT and telecommunications systems. Gained foundational experience in network infrastructure and system administration.",
      color: "bg-gray-400",
      side: "right"
    },
    {
      title: "Various Internships and Roles",
      company: "Multiple Organizations",
      period: "2010 - 2014",
      description: "Gained diverse experience through various internships and entry-level positions, building foundational skills and exploring different aspects of technology and engineering.",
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
