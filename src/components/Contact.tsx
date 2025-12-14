import React from 'react';
import Section from './Section';
import FadeIn from './FadeIn';
import { Mail, Linkedin, ExternalLink, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <Section id="contact" className="py-32">
      <div className="max-w-5xl mx-auto text-center">
        <FadeIn>
          <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">Let's Connect</h2>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            
            {/* Email */}
            <a 
              href="mailto:thanvithb00@gmail.com" 
              className="group flex flex-col items-center gap-4 p-8 rounded-3xl bg-surface/30 border border-white/5 hover:border-primary/40 hover:bg-surface/60 transition-all duration-300 w-full md:w-64"
            >
              <div className="w-14 h-14 bg-zinc-900 rounded-full flex items-center justify-center group-hover:text-primary transition-colors">
                <Mail className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-center">
                <span className="text-sm text-zinc-500 mb-1">Email Me</span>
                <span className="text-zinc-200 font-medium text-sm">thanvithb00@gmail.com</span>
              </div>
            </a>

            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/thanvith-b-555714384" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 p-8 rounded-3xl bg-surface/30 border border-white/5 hover:border-blue-500/40 hover:bg-surface/60 transition-all duration-300 w-full md:w-64"
            >
              <div className="w-14 h-14 bg-zinc-900 rounded-full flex items-center justify-center group-hover:text-blue-500 transition-colors">
                <Linkedin className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-center">
                <span className="text-sm text-zinc-500 mb-1">LinkedIn Profile</span>
                <div className="flex items-center gap-1">
                  <span className="text-zinc-200 font-medium text-sm">Thanvith B</span>
                  <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100" />
                </div>
              </div>
            </a>

            {/* Phone */}
            <a 
              href="tel:+918217374119" 
              className="group flex flex-col items-center gap-4 p-8 rounded-3xl bg-surface/30 border border-white/5 hover:border-green-500/40 hover:bg-surface/60 transition-all duration-300 w-full md:w-64"
            >
              <div className="w-14 h-14 bg-zinc-900 rounded-full flex items-center justify-center group-hover:text-green-500 transition-colors">
                <Phone className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-center">
                <span className="text-sm text-zinc-500 mb-1">Call Me</span>
                <span className="text-zinc-200 font-medium text-sm">+91 8217374119</span>
              </div>
            </a>
            
          </div>
        </FadeIn>
      </div>

      <div className="mt-32 pt-8 border-t border-white/5 text-center text-zinc-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Thanvith B. All rights reserved.</p>
      </div>
    </Section>
  );
};

export default Contact;