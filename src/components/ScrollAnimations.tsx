import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Sparkles, Zap, Star } from 'lucide-react';

const scrollVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const cardHover = {
  hover: {
    scale: 1.05,
    y: -10,
    transition: { duration: 0.3, ease: "easeOut" }
  }
};

const bounceAnimation = {
  initial: { scale: 0.95 },
  animate: { 
    scale: [0.95, 1.05, 1],
    transition: { 
      duration: 0.4, 
      ease: "easeOut",
      times: [0, 0.6, 1]
    }
  }
};

export function ScrollAnimations() {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          variants={scrollVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Scroll & Pop-Up Effects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Smooth animations that bring your content to life as users scroll
          </p>
        </motion.div>

        {/* Staggered Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            { icon: Sparkles, title: "Fade In", description: "Elements smoothly fade into view" },
            { icon: Zap, title: "Slide Up", description: "Content slides up from below" },
            { icon: Star, title: "Scale In", description: "Components scale in with bounce" }
          ].map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                className="bg-white rounded-2xl p-8 shadow-lg cursor-pointer"
                variants={scrollVariants}
                whileHover={cardHover.hover}
              >
                <motion.div
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl mb-6"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <IconComponent size={32} className="text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Pop-up Card Demo */}
        <motion.div
          className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-12 text-white text-center mb-16"
          variants={bounceAnimation}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h3
            className="text-3xl font-bold mb-4"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Bounce Effect Demo
          </motion.h3>
          <motion.p
            className="text-xl text-purple-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            viewport={{ once: true }}
          >
            This card pops in with a satisfying bounce animation
          </motion.p>
        </motion.div>

        {/* Sequential Animation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h3 
              className="text-2xl font-bold text-gray-900"
              variants={scrollVariants}
            >
              Sequential Animations
            </motion.h3>
            {[
              "First element appears",
              "Second element follows",
              "Third element completes the sequence",
              "All elements are now visible"
            ].map((text, index) => (
              <motion.div
                key={index}
                className="flex items-center space-x-4 bg-white rounded-xl p-4 shadow-md"
                variants={scrollVariants}
              >
                <div className="w-8 h-8 bg-indigo-500 text-white rounded-full flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <span className="text-gray-700">{text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            className="relative bg-white rounded-3xl p-8 shadow-lg"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Floating Elements</h3>
            <div className="relative h-48">
              {[
                { x: 20, y: 20, delay: 0.2 },
                { x: 60, y: 80, delay: 0.4 },
                { x: 40, y: 140, delay: 0.6 },
                { x: 80, y: 40, delay: 0.8 }
              ].map((pos, index) => (
                <motion.div
                  key={index}
                  className="absolute w-4 h-4 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full"
                  style={{ left: `${pos.x}%`, top: `${pos.y}px` }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: pos.delay, duration: 0.5 }}
                  viewport={{ once: true }}
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    y: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3
                    }
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll to Top Button */}
        <motion.div
          className="fixed bottom-8 right-8 z-50"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="w-12 h-12 bg-indigo-500 text-white rounded-full shadow-lg flex items-center justify-center"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ 
              scale: 1.1, 
              backgroundColor: "#4F46E5",
              boxShadow: "0 8px 25px rgba(79, 70, 229, 0.3)"
            }}
            whileTap={{ scale: 0.9 }}
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              y: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            <ArrowUp size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}