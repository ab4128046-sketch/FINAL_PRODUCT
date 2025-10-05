import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NTk1OTU5ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    feedback: "The team delivered an exceptional website that exceeded our expectations. Our conversion rate increased by 150% within the first month.",
    rating: 5
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Founder, Creative Studios",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    feedback: "Professional, responsive, and incredibly talented. They brought our vision to life with pixel-perfect precision and amazing attention to detail.",
    rating: 5
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Marketing Director, GrowthCo",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    feedback: "Outstanding work! The new design is not only beautiful but also incredibly functional. Our users love the improved experience.",
    rating: 5
  },
  {
    id: 4,
    name: "David Kim",
    role: "CTO, InnovateLab",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    feedback: "The technical expertise and creative vision they brought to our project was remarkable. Highly recommend for any digital project.",
    rating: 5
  },
  {
    id: 5,
    name: "Lisa Thompson",
    role: "Product Manager, DesignFlow",
    photo: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face",
    feedback: "Amazing collaboration throughout the entire process. They understood our needs perfectly and delivered beyond what we imagined.",
    rating: 5
  }
];

export function TestimonialsSection() {
  const [visibleTestimonials, setVisibleTestimonials] = useState([0, 1, 2]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % testimonials.length;
        setVisibleTestimonials([
          next,
          (next + 1) % testimonials.length,
          (next + 2) % testimonials.length
        ]);
        return next;
      });
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </motion.div>

        {/* Desktop View - 3 cards */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-3 gap-8">
            <AnimatePresence mode="wait">
              {visibleTestimonials.map((index, position) => {
                const testimonial = testimonials[index];
                return (
                  <motion.div
                    key={`${testimonial.id}-${currentIndex}`}
                    className="bg-white rounded-2xl p-8 shadow-lg"
                    initial={{ opacity: 0, x: position === 0 ? -100 : position === 2 ? 100 : 0, y: 20 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    exit={{ opacity: 0, x: position === 0 ? -100 : position === 2 ? 100 : 0, y: -20 }}
                    transition={{ duration: 0.5, delay: position * 0.1 }}
                  >
                    <TestimonialCard testimonial={testimonial} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile/Tablet View - 1 card */}
        <div className="lg:hidden">
          <div className="max-w-md mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="bg-white rounded-2xl p-8 shadow-lg"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
              >
                <TestimonialCard testimonial={testimonials[currentIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-12 space-x-3">
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentIndex 
                  ? 'bg-indigo-500 w-8' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              onClick={() => {
                setCurrentIndex(index);
                setVisibleTestimonials([
                  index,
                  (index + 1) % testimonials.length,
                  (index + 2) % testimonials.length
                ]);
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="text-center h-full flex flex-col">
      {/* Rating Stars */}
      <div className="flex justify-center mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={20} className="text-yellow-400 fill-current" />
        ))}
      </div>
      
      {/* Feedback */}
      <blockquote className="text-gray-700 mb-6 italic flex-grow text-lg leading-relaxed">
        "{testimonial.feedback}"
      </blockquote>
      
      {/* Author */}
      <div className="flex flex-col items-center">
        <div className="w-18 h-18 rounded-full overflow-hidden mb-4 border-4 border-indigo-100">
          <ImageWithFallback
            src={testimonial.photo}
            alt={testimonial.name}
            className="w-full h-full object-cover"
          />
        </div>
        <h4 className="font-bold text-gray-900 text-lg">
          {testimonial.name}
        </h4>
        <p className="text-gray-600 text-sm">
          {testimonial.role}
        </p>
      </div>
    </div>
  );
}