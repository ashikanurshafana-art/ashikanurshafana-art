import React from 'react';
import { motion } from 'framer-motion';
import { Database, Network, PenTool, Briefcase, Code2 } from 'lucide-react';
import { SKILLS_DATA, SkillCategory } from '../data/portfolioData';
import { useLocale } from '../context/LocaleContext';

const GROUPS: { category: Exclude<SkillCategory, 'ALL'>; icon: React.ReactNode }[] = [
  { category: 'DATA MANAGEMENT', icon: <Database className="w-4 h-4" /> },
  { category: 'NETWORKING', icon: <Network className="w-4 h-4" /> },
  { category: 'DIGITAL DESIGN', icon: <PenTool className="w-4 h-4" /> },
  { category: 'OFFICE PRODUCTIVITY', icon: <Briefcase className="w-4 h-4" /> },
  { category: 'DEVELOPMENT TOOLS', icon: <Code2 className="w-4 h-4" /> },
];

export const SkillsSection: React.FC = () => {
  const { lang } = useLocale();

  return (
    <section id="skills" className="py-24 sm:py-28 border-b border-[#E5ECF6] dark:border-[#1E293B]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <span className="font-mono text-xs tracking-[0.16em] text-[#3B82F6] font-medium">
            {lang === 'id' ? 'KEAHLIAN & TEKNOLOGI' : 'SKILLS & TECHNOLOGIES'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10203A] dark:text-[#F1F5F9] mt-2">
            {lang === 'id' ? 'Kemampuan Teknis.' : 'Technical Capabilities.'}
          </h2>
        </div>

        {/* Clean Editorial Directory Layout */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="divide-y divide-[#E5ECF6] dark:divide-[#1E293B] border-t border-b border-[#E5ECF6] dark:border-[#1E293B] bg-[#FFFFFF]/85 dark:bg-[#111827]/85"
        >
          {GROUPS.map((group, idx) => {
            const items = SKILLS_DATA.filter((s) => s.category === group.category);
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="py-7 px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                {/* Left: Category Icon & Title */}
                <div className="md:col-span-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] dark:bg-[#1E293B] border border-[#DBEAFE] dark:border-[#334155] flex items-center justify-center text-[#3B82F6]">
                    {group.icon}
                  </div>
                  <h3 className="font-display text-sm sm:text-base font-semibold tracking-tight text-[#10203A] dark:text-[#F1F5F9]">
                    {group.category}
                  </h3>
                </div>

                {/* Right: Clean Inline Skill Tags */}
                <div className="md:col-span-8 flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill.code}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium bg-[#F4F7FB] dark:bg-[#0B1120] border border-[#DCE6F5] dark:border-[#1E293B] text-[#10203A] dark:text-[#E2E8F0] px-3.5 py-1.5 rounded-full hover:border-[#3B82F6] transition-colors"
                    >
                      <span>{skill.name}</span>
                      {skill.exploring && (
                        <span className="text-[10px] font-medium text-[#3B82F6] bg-[#EFF6FF] dark:bg-[#1E293B] px-2 py-0.5 rounded-full">
                          {lang === 'id' ? 'Diproses' : 'Exploring'}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
