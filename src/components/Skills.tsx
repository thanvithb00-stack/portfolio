import React from 'react';
import Section from './Section';
import FadeIn from './FadeIn';
import { SkillItem } from '../types';
import { 
  Code2, 
  Cpu, 
  Lightbulb, 
  Image as ImageIcon, 
  Video, 
  Globe 
} from 'lucide-react';

const skills: SkillItem[] = [
  { name: 'C Programming', icon: Code2, level: 'Basics' },
  { name: 'Electronics Fundamentals', icon: Cpu },
  { name: 'Problem Solving', icon: Lightbulb },
  { name: 'Photo Editing', icon: ImageIcon },
  { name: 'Video Editing', icon: Video },
  { name: 'Basic Web & Tech', icon: Globe },
];

const Skills: React.FC = () => {
  return (
    <Section id="skills">
      <FadeIn>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Proficiency</h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
             A blend of hardware knowledge, software basics, and creative media skills aimed at holistic engineering development.
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill, index) => (
          <FadeIn key={index} delay={index * 100}>
            <div className="group relative p-6 bg-surface/40 border border-white/5 rounded-2xl overflow-hidden hover:bg-surface hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
              
              {/* Hover Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex items-start gap-4">
                <div className="p-3 bg-zinc-900 rounded-lg group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-300 border border-white/5 group-hover:border-primary/50 shadow-sm">
                  <skill.icon className="w-6 h-6 text-zinc-300 group-hover:text-primary transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-200 group-hover:text-white mb-1 transition-colors">
                    {skill.name}
                  </h3>
                  {skill.level && (
                    <span className="text-xs font-mono text-zinc-500 group-hover:text-zinc-400 transition-colors">
                      {skill.level}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
};

export default Skills;