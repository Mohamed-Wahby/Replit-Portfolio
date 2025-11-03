import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';
import linkedinIcon from "@assets/LinkedIn_icon.svg_1757856366988.png";

interface ContactSectionProps {
  setActiveTab: (tab: string) => void;
}

export default function ContactSection({ setActiveTab }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      // Use environment variables in production, fallback to development values in Replit
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_6160i5n';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_ngon6bb';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'DGGbmjxSiZiwIzZZW';

      // Send email using EmailJS
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject || "Portfolio Contact",
          message: formData.message,
        },
        publicKey
      );
      
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      console.error('EmailJS error:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "m.wahby26@gmail.com",
      color: "bg-blue-accent",
      href: "mailto:m.wahby26@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+201000925549",
      color: "bg-success",
      href: "tel:+201000925549"
    },
  ];

  const socialLinks = [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/m-wahby", icon: "💼", color: "bg-gray-500 hover:bg-gray-400" },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-navy to-navy-light text-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Home Button */}
        <motion.button
          onClick={() => setActiveTab("about")}
          className="md:hidden flex items-center gap-2 text-white hover:text-blue-300 mb-6 font-medium"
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
          <h2 className="text-4xl font-bold mb-4" data-testid="text-contact-title">Get In Touch</h2>
          <p className="text-xl text-gray-300" data-testid="text-contact-subtitle">Let's discuss your next project or collaboration opportunity</p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-6" data-testid="text-contact-info-title">Contact Information</h3>
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.a
                    key={index}
                    href={info.href}
                    className="flex items-center p-4 bg-white bg-opacity-10 rounded-lg hover:bg-opacity-20 transition-all duration-200 cursor-pointer border border-transparent hover:border-white hover:border-opacity-30"
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    data-testid={`link-contact-${index}`}
                  >
                    <div className={`${info.color} p-3 rounded-lg mr-4`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="font-medium" data-testid={`text-contact-label-${index}`}>{info.label}</p>
                      <p className="text-gray-300" data-testid={`text-contact-value-${index}`}>{info.value}</p>
                    </div>
                  </motion.a>
                );
              })}
            </div>
            
            {/* Social Links */}
            <div className="mt-8">
              <h4 className="text-xl font-semibold mb-4" data-testid="text-social-title">Follow Me</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-transform duration-200 flex items-center justify-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    data-testid={`link-social-${index}`}
                  >
                    <div className={`${social.color} p-3 rounded-lg`}>
                      <img src={linkedinIcon} alt="LinkedIn" className="w-6 h-6 shrink-0" />
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Name *</label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Name"
                  className="bg-white bg-opacity-10 border-gray-300 border-opacity-30 text-white placeholder-gray-300 focus:ring-blue-accent focus:border-transparent"
                  data-testid="input-name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email *</label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className="bg-white bg-opacity-10 border-gray-300 border-opacity-30 text-white placeholder-gray-300 focus:ring-blue-accent focus:border-transparent"
                  data-testid="input-email"
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Project Discussion"
                  className="bg-white bg-opacity-10 border-gray-300 border-opacity-30 text-white placeholder-gray-300 focus:ring-blue-accent focus:border-transparent"
                  data-testid="input-subject"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message *</label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="bg-white bg-opacity-10 border-gray-300 border-opacity-30 text-white placeholder-gray-300 focus:ring-blue-accent focus:border-transparent resize-none"
                  data-testid="textarea-message"
                />
              </div>
              
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-accent hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-accent focus:ring-offset-2 focus:ring-offset-navy"
                data-testid="button-submit"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <Send size={16} className="mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
        
        {/* Mobile Home Button - Bottom */}
        <motion.button
          onClick={() => setActiveTab("about")}
          className="md:hidden flex items-center gap-2 text-white hover:text-blue-300 mt-6 font-medium"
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
