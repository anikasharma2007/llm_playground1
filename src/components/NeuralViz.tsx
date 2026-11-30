import React from 'react';
import { motion } from 'framer-motion';

// Simple animated neural network illustration (placeholder)
const NeuralViz: React.FC = () => {
  const nodes = Array.from({ length: 7 }, (_, i) => i);
  return (
    <svg viewBox="0 0 300 200" className="w-full h-64">
      {nodes.map((n) => (
        <motion.circle
          key={n}
          cx={50 + n * 40}
          cy={100}
          r={12}
          fill={n % 2 === 0 ? '#FFB899' : '#F28C75'}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: n * 0.1, duration: 0.5 }}
        />
      ))}
      {/* Connect lines */}
      {nodes.slice(0, -1).map((n) => (
        <line
          key={n}
          x1={50 + n * 40}
          y1={100}
          x2={50 + (n + 1) * 40}
          y2={100}
          stroke="#FFCBA4"
          strokeWidth={2}
          strokeDasharray="4 2"
        />
      ))}
    </svg>
  );
};

export default NeuralViz;
