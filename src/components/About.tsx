import React from 'react';
import Section from './Section';
import FadeIn from './FadeIn';
import { BookOpen, GraduationCap, MapPin, Target } from 'lucide-react';
import { EducationItem } from '../types';

const educationData: EducationItem[] = [
  {
    degree: "B.E. in Electronics & Communication",
    institution: "KVG COLLEGE OF ENGINEERING",
    details: "Currently Pursuing",
    year: "Present"
  },
  {
    degree: "12th Grade (State Board)",
    institution: "KVG AMARAJYOTHI COLLEGE",
    details: "Secured 83%",
    year: "Completed"
  },
  {
    degree: "10th Grade (CBSE)",
    institution: "KVG INTERNATIONAL PUBLIC SCHOOL",
    details: "Secured 75%",
    year: "Completed"
  }
];

const About: React.FC = () => {
  return (
    <Section id="about" className="bg-gradient-to-b from-transparent to-surface/30">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left Column: Bio & Purpose */}
        <div className="space-y-10">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              About Me
            </h2>
            <p className="text-zinc-300 leading-relaxed text-lg mb-6">
              I am an <strong className="text-white font-semibold">Electronics and Communication Engineering</strong> student at 
              KVG College of Engineering driven by a deep interest in technology and problem-solving.
            </p>
            <div className="bg-surface border border-white/5 p-6 rounded-2xl mb-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-accent w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-medium mb-1">Industrial Exposure</h4>
                  <p className="text-zinc-400 text-sm">
                    Recently visited <strong className="text-zinc-200">IIT Palakkad</strong> for a specialized web development workshop, 
                    gaining practical exposure to modern development workflows and collaborative learning environments.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="relative">
              <div className="flex items-start gap-3">
                <Target className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <p className="text-zinc-400 italic">
                  “This portfolio showcases my education, skills, and learning journey as an Electronics and Communication Engineering student. It reflects my interest in technology, continuous learning, and professional growth, while providing a clear way to connect with me.”
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Right Column: Education Timeline */}
        <div>
          <FadeIn delay={400}>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
              <GraduationCap className="text-primary" />
              Education Journey
            </h3>
            <div className="relative space-y-8">
              
              {educationData.map((item, index) => (
                <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  
                  {/* Icon Marker */}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-zinc-800 bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:border-primary transition-colors duration-300">
                    <BookOpen className="w-4 h-4 text-zinc-400 group-hover:text-primary transition-colors" />
                  </div>
                  
                  {/* Card Content */}
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-white/5 bg-surface/50 hover:bg-surface hover:border-white/10 transition-all duration-300 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-zinc-100">{item.degree}</h4>
                      <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">{item.year}</span>
                    </div>
                    <div className="text-sm font-medium text-zinc-400 mb-1">{item.institution}</div>
                    <div className="text-sm text-zinc-500">{item.details}</div>
                  </div>
                  
                </div>
              ))}

            </div>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
};

export default About;