import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';
import { ChevronDown } from 'lucide-react';

interface FormFieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  hint,
  error,
  children,
  className = '',
}: FormFieldProps) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label
        htmlFor={id}
        className="block text-xs font-semibold tracking-wide text-[#202B27]"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="text-xs font-medium text-[#8F3824]">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs leading-relaxed text-[#4A5851]">{hint}</p>
      ) : null}
    </div>
  );
}

interface SelectOption {
  value: string;
  label: string;
}

interface SelectInputProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  options: SelectOption[];
}

export function SelectInput({
  options,
  className = '',
  ...props
}: SelectInputProps) {
  return (
    <div className="relative">
      <select
        {...props}
        className={`h-[42px] w-full appearance-none rounded-xl border border-[#DDE3DD] bg-white pr-9 pl-3.5 text-sm font-medium text-[#202B27] transition-colors duration-150 hover:border-[#347C65]/80 focus-visible:border-[#174B3A] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#174B3A]/20 ${className}`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#4A5851]"
        aria-hidden="true"
      />
    </div>
  );
}

export function TextInput({
  className = '',
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`h-[42px] w-full rounded-xl border border-[#DDE3DD] bg-white px-3.5 text-sm text-[#202B27] placeholder:text-[#65736C] transition-colors duration-150 hover:border-[#347C65]/80 focus-visible:border-[#174B3A] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#174B3A]/20 disabled:cursor-not-allowed disabled:bg-[#F7F6F0] disabled:text-[#4A5851] ${className}`}
    />
  );
}

export function TextareaInput({
  className = '',
  rows = 3,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      rows={rows}
      className={`w-full rounded-xl border border-[#DDE3DD] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#202B27] placeholder:text-[#65736C] transition-colors duration-150 hover:border-[#347C65]/80 focus-visible:border-[#174B3A] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#174B3A]/20 disabled:cursor-not-allowed disabled:bg-[#F7F6F0] disabled:text-[#4A5851] ${className}`}
    />
  );
}
