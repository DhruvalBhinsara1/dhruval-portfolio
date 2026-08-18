import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const AboutCard: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 px-6 md:px-12 bg-transparent">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 text-center tracking-tight text-gray-950">
          About
        </h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          viewport={{ once: true }}
          className="w-full rounded-[1.75rem] border border-black/10 bg-white/75 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.10)] backdrop-blur-xl md:p-12 lg:p-16"
        >
          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
            {/* Avatar Section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex-shrink-0"
            >
              <div className="flex h-48 w-48 items-center justify-center overflow-hidden rounded-[1.5rem] bg-gray-100 shadow-inner md:h-64 md:w-64">
                <img 
                  src="/dhruval-profile.jpg" 
                  srcSet="/dhruval-profile.jpg 320w, /dhruval-profile.jpg 640w"
                  sizes="(max-width: 640px) 320px, 640px"
                  alt="Dhruval Bhinsara"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </motion.div>

            {/* Content Section */}
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
                viewport={{ once: true }}
                className="flex flex-wrap items-center justify-between gap-3 mb-2"
              >
                <h3 className="text-3xl md:text-4xl font-bold text-black">
                  Dhruval Bhinsara
                </h3>

                <a
                  href="#sariv"
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 px-3.5 py-1 text-xs font-bold text-amber-800 transition hover:bg-amber-500/20"
                >
                  <Sparkles className="h-3 w-3 text-amber-600" />
                  Founder @ SARIV
                  <ArrowUpRight className="h-3 w-3 text-amber-600" />
                </a>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-gray-600 mb-6 font-medium"
              >
                Surat, Gujarat, India · B.Tech CSE @ Parul University
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.5 }}
                viewport={{ once: true }}
                className="mb-6"
              >
                <p className="text-lg leading-relaxed text-black mb-4">
                  I'm a <strong>Computer Science undergrad</strong>, <strong>iOS developer</strong>, and <strong>AI Systems Engineer</strong>. As the founder of <strong>SARIV</strong>, I build intelligent municipal operating systems like <strong>CivicOS</strong> that connect multimodal AI, PostGIS spatial computing, and zero-knowledge cryptography to real-world governance.
                </p>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {['Swift', 'SwiftUI', 'Python', 'PyTorch', 'FastAPI', 'PostGIS', 'Gemini 2.5', 'Next.js 15', 'React Native', 'SQL'].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-black px-3.5 py-1.5 text-xs sm:text-sm font-medium text-white shadow-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.6 }}
                viewport={{ once: true }}
                className="space-y-4 text-base leading-relaxed text-gray-700"
              >
                <p>
                  My engineering journey started in <span className="font-medium text-blue-600">data analytics</span>: SQL, Python, Excel, Power BI, and Tableau work that made massive datasets actionable.
                </p>

                <p>
                  That foundation evolved into building production AI architectures and native mobile platforms. Through <a href="#sariv" className="font-semibold text-amber-700 hover:underline">SARIV</a>, I lead the development of <span className="font-medium text-black">CivicOS</span> for automated municipal governance. Concurrently, I build secure iOS features with SwiftUI as a freelance developer at <span className="font-medium text-black">Covert Defenses</span> and train deep learning models such as PyTorch EV charging predictors.
                </p>

                <p>
                  Away from the terminal, I spend time exploring <span className="font-medium text-red-600">Formula 1</span> telemetry and race craft, filmmaking and cinematography, reading sci-fi and systems architecture papers, and listening to indie rock.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutCard;
