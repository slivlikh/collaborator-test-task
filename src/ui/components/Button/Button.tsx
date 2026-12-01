import {
  type PropsWithChildren,
  type DetailedHTMLProps,
  type ButtonHTMLAttributes,
} from 'react';
import style from './Button.module.css';
import clsx from 'clsx';

type ButtonProps = DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;

export const Button = ({
  children,
  className,
  ...props
}: PropsWithChildren<ButtonProps>) => {
  return (
    <button {...props} className={clsx(style.button, className)}>
      {children}
    </button>
  );
};
