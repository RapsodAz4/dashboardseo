import React from 'react';
import { motion } from 'framer-motion';
import Icon from '@/components/common/Icon';

const AnimatedMetric = ({ title, value, iconName, description }) => {
  return (
    <motion.div
      className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center justify-center min-h-[180px]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
    >
      <Icon name={iconName} size={48} className="text-[#3B82F6] mb-4" />
      <h3 className="text-xl font-semibold text-[#1E293B] mb-2">{title}</h3>
      <motion.p
        className="text-4xl font-bold text-[#3B82F6]"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      >
        {value}
      </motion.p>
      <p className="text-sm text-[#94A3B8] mt-2">{description}</p>
    </motion.div>
  );
};

export default AnimatedMetric;
