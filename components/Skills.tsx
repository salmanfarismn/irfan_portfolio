'use client';

import { motion } from 'framer-motion';

export default function Skills() {
  const skillCategories = [
    {
      category: 'Backend',
      icon: '⚙️',
      skills: ['Node.js', 'Express.js', 'Next.js API Routes', 'REST APIs', 'WebSockets'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      category: 'Database',
      icon: '🗄️',
      skills: ['MongoDB', 'PostgreSQL', 'Firebase', 'Prisma', 'Mongoose'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      category: 'Frontend',
      icon: '🎨',
      skills: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Responsive Design'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      category: 'Tools & Practices',
      icon: '🛠️',
      skills: ['Git & GitHub', 'Docker', 'AWS', 'RESTful Design', 'Agile'],
      color: 'from-orange-500 to-red-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="skills" className="py-20 bg-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-white mb-16 text-center"
        >
          Technical <span className="text-cyan-400">Skills</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
              className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-8 hover:border-cyan-500/50 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">{category.icon}</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {category.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 bg-slate-700/50 border border-slate-600 text-cyan-300 rounded-full text-sm font-medium hover:border-cyan-400 hover:bg-slate-600/50 transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills progress bars */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-slate-800/30 backdrop-blur border border-slate-700 rounded-lg p-8"
        >
          <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
            <span>📈</span> Expertise Level
          </h3>

          <div className="space-y-6">
            {[
              { label: 'Backend Development', progress: 90 },
              { label: 'API Design & Development', progress: 85 },
              { label: 'Database Management', progress: 80 },
              { label: 'Full-Stack Development', progress: 75 },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-300 font-medium">{item.label}</span>
                  <span className="text-cyan-400 font-semibold">{item.progress}%</span>
                </div>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.progress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  viewport={{ once: true }}
                  className="h-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
