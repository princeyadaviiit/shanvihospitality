import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'outline';
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}

interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = '', variant = 'default' }: CardProps) {
  // Base styles for all cards - requirement 11.10: 8px border radius for cards
  const baseStyles = 'rounded-md overflow-hidden';

  // Variant styles - requirement 11.11: consistent shadow styles
  const variantStyles = {
    default: 'bg-white border border-gray-200',
    elevated: 'bg-white shadow-md hover:shadow-lg transition-shadow duration-300',
    outline: 'bg-transparent border-2 border-deep-saffron',
  };

  return (
    <div className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }: CardHeaderProps) {
  // Requirement 11.9: consistent spacing using Tailwind CSS spacing scale
  return <div className={`px-6 py-4 border-b border-gray-200 ${className}`}>{children}</div>;
}

export function CardBody({ children, className = '' }: CardBodyProps) {
  // Requirement 11.9: consistent spacing using Tailwind CSS spacing scale
  return <div className={`px-6 py-4 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }: CardFooterProps) {
  // Requirement 11.9: consistent spacing using Tailwind CSS spacing scale
  return <div className={`px-6 py-4 border-t border-gray-200 ${className}`}>{children}</div>;
}
