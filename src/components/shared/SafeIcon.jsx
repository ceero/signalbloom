import React from 'react';

const SafeIcon = ({ icon: Icon, ...props }) => {
  if (!Icon) return <div className={`bg-white/10 rounded ${props.className || 'w-4 h-4'}`} />;
  if (typeof Icon === 'string') return <span className={props.className}>{Icon}</span>;
  if (React.isValidElement(Icon)) return React.cloneElement(Icon, props);
  if (typeof Icon === 'function' || typeof Icon === 'object') return <Icon {...props} />;
  return <div className={`bg-white/10 rounded ${props.className || 'w-4 h-4'}`} />;
};

export default SafeIcon;
