import React from "react";
import { motion } from "framer-motion";
import { BarChart3, Brain, Code, Database, Smartphone } from "lucide-react";
import { skillGroups } from "@/data/portfolio";
import type { SkillGroup } from "@/data/portfolio";

const skillIcons: Record<SkillGroup["icon"], React.ElementType> = {
  analytics: BarChart3,
  ml: Brain,
  mobile: Smartphone,
  backend: Database,
  tools: Code,
};

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="bg-[#ffffff] border-t border-[#e0e0e0] px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          viewport={{ once: true }}
          className="mb-12 grid gap-4 md:mb-14 md:grid-cols-[0.75fr_1.25fr] md:items-end"
        >
          <div>
            <p className="mb-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#7a7a7a]">
              Capabilities
            </p>
            <h2 className="text-[32px] md:text-[40px] font-semibold tracking-[-0.28px] leading-[1.1] text-[#1d1d1f]">
              What I work with
            </h2>
          </div>
          <p className="text-[17px] leading-[1.47] tracking-[-0.224px] text-[#7a7a7a]">
            Started in data analytics, now building full products — models, mobile apps, and the backends for them.
          </p>
        </motion.div>

        <div className="grid gap-4">
          {skillGroups.map((group, index) => {
            const Icon = skillIcons[group.icon];

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
                viewport={{ once: true }}
                className="grid gap-5 rounded-[18px] border border-[#e0e0e0] bg-[#fafafc] p-6 md:grid-cols-[220px_1fr] md:items-center"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-[12px] border border-[#e0e0e0] bg-[#ffffff] text-[#1d1d1f]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-semibold tracking-[-0.224px] text-[#1d1d1f]">{group.title}</h3>
                    <p className="mt-1 text-[13px] leading-[1.45] text-[#7a7a7a] md:hidden">
                      {group.summary}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="hidden text-[14px] leading-[1.5] text-[#7a7a7a] md:block">
                    {group.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#e0e0e0] bg-[#ffffff] px-3 py-1 text-[13px] font-medium text-[#333333]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
