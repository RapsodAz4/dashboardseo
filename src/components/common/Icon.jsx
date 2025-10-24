import React from 'react';
import * as LucideIcons from 'lucide-react'; // Import all icons from lucide-react

const Icon = ({ name, size = 24, stroke = 1.5, color = 'currentColor', ...props }) => {
  const IconComponent = LucideIcons[name]; // Use LucideIcons

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in LucideIcons.`);
    return null;
  }

  return (
    <IconComponent size={size} strokeWidth={stroke} color={color} {...props} /> // Use strokeWidth for Lucide
  );
};

export default Icon;
