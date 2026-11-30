import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'subtle'
  | 'ghost'
  | 'danger'
  | 'emphasis-light'
  | 'citrus';
export type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-b from-[#1A5542] to-[#174B3A] text-white border border-[#174B3A] shadow-[0_6px_16px_-4px_rgba(23,75,58,0.28)] hover:from-[#21644E] hover:to-[#1D5945] hover:shadow-[0_10px_22px_-6px_rgba(23,75,58,0.34)]',
  secondary:
    'bg-white/90 text-[#174B3A] border border-[#DDE3DD] shadow-[0_1px_2px_rgba(23,75,58,0.04)] hover:border-[#347C65] hover:bg-[#E9EFE8]/75',
  subtle:
    'bg-[#E9EFE8] text-[#174B3A] border border-[#C5D5CA] hover:bg-[#DCE7DE]',
  ghost:
    'bg-transparent text-[#202B27] border border-transparent hover:bg-[#E9EFE8]/85 hover:text-[#174B3A]',
  danger:
    'bg-white text-[#8F3824] border border-[#C96C55]/50 hover:bg-[#FBF0ED] hover:border-[#C96C55]',
  'emphasis-light':
    'bg-white text-[#174B3A] border border-white shadow-[0_6px_18px_-4px_rgba(0,0,0,0.2)] hover:bg-[#E9EFE8]',
  citrus:
    'bg-[#C6D65A] text-[#174B3A] border border-[#C6D65A] shadow-[0_6px_18px_-4px_rgba(198,214,90,0.45)] hover:bg-[#D2E06E] hover:border-[#D2E06E]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[36px] px-3 py-1.5 text-xs rounded-lg gap-1.5',
  md: 'min-h-[42px] px-4 py-2 text-xs sm:text-sm rounded-xl gap-2',
  lg: 'min-h-[46px] px-5 py-2.5 text-sm rounded-xl gap-2',
};

const BASE_INTERACTIVE =
  'items-center justify-center font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50';

function getDisplayClass(className: string): string {
  return /(^|\s)(hidden|max-\w+:hidden)\b/.test(className) ? '' : 'inline-flex';
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${getDisplayClass(className)} ${BASE_INTERACTIVE} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends LinkProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function LinkButton({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={`${getDisplayClass(className)} ${BASE_INTERACTIVE} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim()}
      {...props}
    >
      {children}
    </Link>
  );
}
