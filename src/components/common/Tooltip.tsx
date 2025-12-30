import React from 'react';
import './Tooltip.css';

interface TooltipProps {
  label: string;
}

const Tooltip: React.FC<TooltipProps> = ({ label }) => {
  return (
    <span className="tooltip-wrapper">
      <span className="tooltip-icon">i</span>
      <span className="tooltip-content">{label}</span>
    </span>
  );
};

export default Tooltip;

