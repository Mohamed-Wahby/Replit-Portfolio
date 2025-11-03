import { useState } from "react";
import Header from "@/components/header";
import AboutSection from "@/components/about-section";
import TimelineSection from "@/components/timeline-section";
import SkillsSection from "@/components/skills-section";
import ProjectsSection from "@/components/projects-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  const [activeTab, setActiveTab] = useState("about");

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="font-inter bg-gray-light text-navy">
      <Header activeTab={activeTab} setActiveTab={handleTabChange} />
      
      <main className="pt-16">
        {activeTab === "about" && <AboutSection setActiveTab={handleTabChange} />}
        {activeTab === "timeline" && <TimelineSection setActiveTab={handleTabChange} />}
        {activeTab === "skills" && <SkillsSection setActiveTab={handleTabChange} />}
        {activeTab === "projects" && <ProjectsSection setActiveTab={handleTabChange} />}
        {activeTab === "contact" && <ContactSection setActiveTab={handleTabChange} />}
      </main>
      
      <Footer />
    </div>
  );
}
