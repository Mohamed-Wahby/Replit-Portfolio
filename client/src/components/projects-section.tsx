import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import fachmedienScreenshot from "@assets/image_1756374656903.png";

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All Projects" },
    { id: "web", label: "Web Apps/APIs" },
    { id: "api", label: "Internal Tools" },
  ];

  const projects = [
    {
      title: "Fachmedien.de",
      description: "Full-stack e-commerce marketplace for professional legal publications featuring comprehensive barrier-free, device-responsive design with multi-vendor catalog management, user authentication system, payment gateway integration, advanced filtering, and subscription-based services for 50,000+ business customers.",
      image: fachmedienScreenshot,
      tags: [".NET Core", "Entity Framework", "DevExtreme", "JavaScript", "jQuery", "Ajax", "SCSS"],
      category: "web",
      url: "https://www.fachmedien.de"
    },
    {
      title: "Pubmanager",
      description: "Django-powered content management platform that centralizes publication metadata, pricing, and digital assets, featuring automated multi-channel distribution to external e-commerce platforms via RESTful API endpoints, FTP synchronization, and AWS cloud integration for streamlined content delivery workflows.",
      image: "https://images.unsplash.com/photo-1568667256549-094345857637?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["Django", "Python", "Bootstrap", "SQLite", "REST API", "JSON", "Database", "Content Management"],
      category: "web"
    },
    {
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates, team collaboration features, and project tracking capabilities.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["Next.js", "Socket.io", "Redis"],
      category: "web"
    },
    {
      title: "RESTful API Service",
      description: "Scalable REST API with authentication, rate limiting, and comprehensive documentation. Deployed on AWS with auto-scaling capabilities.",
      image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["Express.js", "PostgreSQL", "AWS"],
      category: "api"
    },
    {
      title: "Analytics Dashboard",
      description: "Real-time analytics dashboard with interactive charts, data visualization, and export capabilities for business intelligence.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["Vue.js", "D3.js", "Python"],
      category: "web"
    },
    {
      title: "Social Media Platform",
      description: "Full-featured social media platform with user profiles, real-time messaging, content sharing, and advanced privacy controls.",
      image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["React", "GraphQL", "AWS S3"],
      category: "web"
    },
    {
      title: "XSLT Converters",
      description: "Specialized XML processing tools for online publishing workflows that individually and bulk process publication XML files to create various output formats for different purposes, including automated generation of yearly registers and comprehensive publication table of contents.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["XSLT", "XML", "XPath", "DTD", "Oxygen Editor"],
      category: "api"
    }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const tagColors = {
    "React": "bg-blue-100 text-blue-800",
    "Node.js": "bg-green-100 text-green-800",
    "MongoDB": "bg-purple-100 text-purple-800",
    "Next.js": "bg-blue-100 text-blue-800",
    "Socket.io": "bg-yellow-100 text-yellow-800",
    "Redis": "bg-red-100 text-red-800",
    "Express.js": "bg-green-100 text-green-800",
    "PostgreSQL": "bg-blue-100 text-blue-800",
    "AWS": "bg-orange-100 text-orange-800",
    "React Native": "bg-blue-100 text-blue-800",
    "Firebase": "bg-purple-100 text-purple-800",
    "Expo": "bg-green-100 text-green-800",
    "Vue.js": "bg-blue-100 text-blue-800",
    "D3.js": "bg-yellow-100 text-yellow-800",
    "Python": "bg-green-100 text-green-800",
    "GraphQL": "bg-purple-100 text-purple-800",
    "AWS S3": "bg-orange-100 text-orange-800",
    ".NET Core": "bg-purple-100 text-purple-800",
    "Entity Framework": "bg-indigo-100 text-indigo-800",
    "DevExtreme": "bg-orange-100 text-orange-800",
    "JavaScript": "bg-yellow-100 text-yellow-800",
    "jQuery": "bg-blue-100 text-blue-800",
    "Ajax": "bg-green-100 text-green-800",
    "SCSS": "bg-pink-100 text-pink-800",
    "Django": "bg-green-100 text-green-800",
    "Bootstrap": "bg-purple-100 text-purple-800",
    "SQLite": "bg-gray-100 text-gray-800",
    "REST API": "bg-indigo-100 text-indigo-800",
    "JSON": "bg-gray-100 text-gray-800",
    "Database": "bg-emerald-100 text-emerald-800",
    "Content Management": "bg-teal-100 text-teal-800",
    "XSLT": "bg-orange-100 text-orange-800",
    "XML": "bg-red-100 text-red-800",
    "XPath": "bg-yellow-100 text-yellow-800",
    "DTD": "bg-lime-100 text-lime-800",
    "Oxygen Editor": "bg-cyan-100 text-cyan-800"
  };

  return (
    <section className="min-h-screen bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-navy mb-4" data-testid="text-projects-title">Featured Projects</h2>
          <p className="text-xl text-gray-600" data-testid="text-projects-subtitle">Some of my recent work and accomplishments</p>
        </motion.div>
        
        {/* Project Filter */}
        <div className="flex justify-center mb-12">
          <div className="flex space-x-4 bg-gray-100 p-2 rounded-lg">
            {filters.map((filter) => (
              <motion.button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  activeFilter === filter.id
                    ? "bg-blue-accent text-white"
                    : "text-gray-600 hover:text-gray-800"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid={`button-filter-${filter.id}`}
              >
                {filter.label}
              </motion.button>
            ))}
          </div>
        </div>
        
        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              layout
              data-testid={`card-project-${index}`}
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-48 object-cover"
                data-testid={`img-project-${index}`}
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-navy mb-2" data-testid={`text-project-title-${index}`}>
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4" data-testid={`text-project-description-${index}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className={`px-3 py-1 text-xs rounded-full ${tagColors[tag as keyof typeof tagColors] || "bg-gray-100 text-gray-800"}`}
                      data-testid={`tag-project-${index}-${tagIndex}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {project.url && (
                  <div className="flex space-x-4">
                    <motion.a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-accent hover:text-blue-600 font-medium flex items-center"
                      whileHover={{ scale: 1.05 }}
                      data-testid={`link-project-demo-${index}`}
                    >
                      <ExternalLink size={16} className="mr-1" />
                      Live Demo
                    </motion.a>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
