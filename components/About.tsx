'use client';

import { motion } from 'framer-motion';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  };

  const aboutItems = [
    {
      icon: '📍',
      title: 'Location',
      content: 'Kerala, India',
    },
    {
      icon: '🎓',
      title: 'Education',
      content: 'MCA (2025 - Present)',
    },
  ];

  return (
    <section id="about" className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center"
        >
          About <span className="text-cyan-400">Me</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left side - Bio */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="space-y-4">
              <p className="text-slate-300 text-lg leading-relaxed">
                I'm a passionate MERN stack developer with a strong focus on backend architecture and API development. My expertise lies in building scalable, efficient systems that power modern applications.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                With a deep understanding of Node.js, Express, and database management, I design robust APIs and database schemas that form the backbone of reliable applications. I'm equally comfortable with frontend technologies, having built responsive interfaces with React and Next.js.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                Currently pursuing my MCA, I'm continuously expanding my knowledge in full-stack development while maintaining a specialization in backend technologies. I'm open to opportunities where I can contribute my expertise to backend-focused roles.
              </p>
            </div>
          </motion.div>

          {/* Right side - Info Cards */}
          <motion.div variants={itemVariants} className="space-y-6">
            {aboutItems.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ x: 10 }}
                className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6 hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{item.icon}</div>
                  <div>
                    <h3 className="text-cyan-400 font-semibold text-lg mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-300">{item.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Stats */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 rounded-lg p-6 backdrop-blur"
            >
              <div className="text-center">
                <p className="text-3xl font-bold text-cyan-400 mb-2">MERN Stack</p>
                <p className="text-slate-300">Full-stack development with backend specialization</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
