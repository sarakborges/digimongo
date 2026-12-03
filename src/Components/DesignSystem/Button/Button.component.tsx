import type { ButtonHTMLAttributes, FC } from 'react';
import './Button.style.css';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: FC<ButtonProps> = ({
  children,
  className,
  ...rest
}) => (
  <button
    className={['button', className].filter(Boolean).join(' ')}
    {...rest}
  >
    {children}
  </button>
);
