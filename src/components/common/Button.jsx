import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  to, 
  href, 
  onClick,
  type = 'button',
  icon: Icon
}) => {
  const baseClasses = "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 transform active:scale-95";
  
  const variants = {
    primary: "bg-royal text-white hover:bg-navy shadow-md hover:shadow-lg",
    secondary: "bg-emerald text-white hover:bg-green-600 shadow-md hover:shadow-lg",
    outline: "border-2 border-navy text-navy hover:bg-navy hover:text-white",
    white: "bg-white text-navy hover:bg-gray-50 shadow-md hover:shadow-lg",
    glass: "bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30"
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };
  
  const buttonClasses = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;
  
  const content = (
    <>
      {children}
      {Icon && <Icon className="ml-2 w-5 h-5" />}
    </>
  );

  if (to) {
    return <Link to={to} className={buttonClasses}>{content}</Link>;
  }
  
  if (href) {
    return <a href={href} className={buttonClasses} target="_blank" rel="noopener noreferrer">{content}</a>;
  }
  
  return (
    <button type={type} onClick={onClick} className={buttonClasses}>
      {content}
    </button>
  );
};

export default Button;
