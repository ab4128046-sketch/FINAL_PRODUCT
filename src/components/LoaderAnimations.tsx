import React from 'react';
import { motion } from 'motion/react';

export function RippleLoader({ size = 80, color = "#6366F1" }: { size?: number; color?: string }) {
  return (
    <div className="flex items-center justify-center" style={{ width: size, height: size }}>
      <div className="relative">
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            className="absolute rounded-full border-2 opacity-75"
            style={{
              borderColor: color,
              width: size * 0.8,
              height: size * 0.8,
              left: -size * 0.4,
              top: -size * 0.4,
            }}
            animate={{
              scale: [0, 2],
              opacity: [1, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: index * 0.6,
              ease: "easeOut"
            }}
          />
        ))}
        <div
          className="rounded-full"
          style={{
            backgroundColor: color,
            width: size * 0.2,
            height: size * 0.2,
          }}
        />
      </div>
    </div>
  );
}

export function DotOrbitLoader({ size = 80, color = "#6366F1" }: { size?: number; color?: string }) {
  const dotSize = size * 0.15;
  const radius = size * 0.3;

  return (
    <div className="flex items-center justify-center" style={{ width: size, height: size }}>
      <div className="relative">
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            className="absolute rounded-full"
            style={{
              backgroundColor: color,
              width: dotSize,
              height: dotSize,
              left: -dotSize / 2,
              top: -dotSize / 2,
            }}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
            transformTemplate={({ rotate }) => 
              `rotate(${rotate}) translateX(${radius}px) rotate(-${rotate})`
            }
            initial={{
              rotate: index * 120,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function PulseLoader({ size = 80, color = "#6366F1" }: { size?: number; color?: string }) {
  return (
    <div className="flex items-center justify-center space-x-2">
      {[0, 1, 2].map((index) => (
        <motion.div
          key={index}
          className="rounded-full"
          style={{
            backgroundColor: color,
            width: size * 0.2,
            height: size * 0.2,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [1, 0.5, 1],
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            delay: index * 0.2,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}

export function SpinnerLoader({ size = 80, color = "#6366F1" }: { size?: number; color?: string }) {
  return (
    <motion.div
      className="rounded-full border-4 border-gray-200"
      style={{
        width: size,
        height: size,
        borderTopColor: color,
      }}
      animate={{ rotate: 360 }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: "linear"
      }}
    />
  );
}

export function LoadersDemo() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Loading Animations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Smooth and engaging loading indicators for better user experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-50 rounded-2xl p-8 mb-4">
              <RippleLoader />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Ripple Loader</h3>
            <p className="text-gray-600 text-sm">Expanding ripple effect</p>
          </motion.div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-50 rounded-2xl p-8 mb-4">
              <DotOrbitLoader />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Dot Orbit</h3>
            <p className="text-gray-600 text-sm">Orbiting dots animation</p>
          </motion.div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-50 rounded-2xl p-8 mb-4">
              <PulseLoader />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Pulse Loader</h3>
            <p className="text-gray-600 text-sm">Pulsing dots sequence</p>
          </motion.div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-50 rounded-2xl p-8 mb-4">
              <SpinnerLoader />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Spinner</h3>
            <p className="text-gray-600 text-sm">Classic spinning loader</p>
          </motion.div>
        </div>

        {/* Interactive Demo */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl p-8 text-white text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-4">Loading State Demo</h3>
          <p className="text-indigo-100 mb-6">
            Click below to see how loading states enhance user experience
          </p>
          <div className="flex justify-center">
            <RippleLoader size={60} color="#FFFFFF" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}