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

  return (
    <div className="font-inter bg-gray-light text-navy">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="pt-16">
        {activeTab === "about" && <AboutSection setActiveTab={setActiveTab} />}
        {activeTab === "timeline" && <TimelineSection setActiveTab={setActiveTab} />}
        {activeTab === "skills" && <SkillsSection setActiveTab={setActiveTab} />}
        {activeTab === "projects" && <ProjectsSection setActiveTab={setActiveTab} />}
        {activeTab === "contact" && <ContactSection setActiveTab={setActiveTab} />}
      </main>
      
      <Footer />
    </div>
  );
}
