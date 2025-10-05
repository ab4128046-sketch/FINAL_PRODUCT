import React, { useState } from 'react';
import { motion } from 'motion/react';

interface RippleButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'default' | 'large';
  onClick?: () => void;
  className?: string;
}

export function RippleButton({ 
  children, 
  variant = 'primary', 
  size = 'default',
  onClick,
  className = ''
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();

    setRipples(prev => [...prev, { x, y, id }]);

    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== id));
    }, 400);

    onClick?.();
  };

  const baseClasses = `
    relative overflow-hidden transition-all duration-200 
    ${size === 'large' ? 'px-8 py-4 text-lg' : 'px-6 py-3'}
    rounded-xl font-medium
  `;

  const variantClasses = variant === 'primary' 
    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 hover:to-purple-600 shadow-lg hover:shadow-xl'
    : 'bg-transparent border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm';

  return (
    <motion.button
      className={`${baseClasses} ${variantClasses} ${className}`}
      onClick={handleClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {ripples.map(ripple => (
        <motion.span
          key={ripple.id}
          className="absolute rounded-full bg-white/30 pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
          }}
          initial={{ width: 0, height: 0, x: '-50%', y: '-50%' }}
          animate={{ width: 100, height: 100, opacity: [0.5, 0] }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      ))}
      {children}
    </motion.button>
  );
}