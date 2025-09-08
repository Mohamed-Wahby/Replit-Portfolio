import { useState } from "react";
import { motion } from "framer-motion";
import { User, History, Code, Folder, Mail, Menu } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: "about", label: "About", icon: User },
    { id: "timeline", label: "History", icon: History },
    { id: "skills", label: "Skills", icon: Code },
    { id: "projects", label: "Projects", icon: Folder },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-lg z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold text-navy" data-testid="text-site-title">Mohamed Wahby, MSc.</h1>
            <p className="text-sm text-gray-600" data-testid="text-site-subtitle">Senior Full Stack Developer</p>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => handleTabClick(tab.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center ${
                      activeTab === tab.id
                        ? "bg-blue-accent text-white"
                        : "text-navy-light hover:text-navy hover:bg-gray-100"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    data-testid={`button-tab-${tab.id}`}
                  >
                    <Icon size={16} className="mr-2" />
                    {tab.label}
                  </motion.button>
                );
              })}
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-navy hover:text-blue-accent"
              data-testid="button-mobile-menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>
      
      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-white border-t"
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`block px-3 py-2 text-base font-medium w-full text-left flex items-center ${
                    activeTab === tab.id
                      ? "bg-blue-accent text-white"
                      : "text-navy-light hover:text-navy hover:bg-gray-100"
                  }`}
                  data-testid={`button-mobile-tab-${tab.id}`}
                >
                  <Icon size={16} className="mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </header>
  );
}
