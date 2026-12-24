import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'light';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  children,
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-[12px] whitespace-nowrap shrink-0 transition-all duration-[200ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'bg-[#123B2B] text-[#F8F5EF] hover:bg-[#0B281E] hover:-translate-y-[1px] shadow-xs',
    secondary:
      'bg-transparent border border-[#123B2B]/30 text-[#123B2B] hover:border-[#123B2B] hover:bg-[#123B2B]/[0.04] hover:-translate-y-[1px]',
    light:
      'bg-[#F8F5EF] text-[#0B281E] hover:bg-white hover:-translate-y-[1px] shadow-xs',
  };

  const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'min-h-[40px] px-4 py-2 text-sm',
    md: 'min-h-[44px] px-6 py-2.5 text-[0.95rem]',
    lg: 'min-h-[48px] px-7 py-3 text-base',
  };

  const combined = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combined}>
        {children}
      </a>
    );
  }

  return (
    <button className={combined} {...props}>
      {children}
    </button>
  );
};
