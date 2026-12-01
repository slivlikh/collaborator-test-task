import { type PropsWithChildren } from 'react';
import style from './Description.module.css';

export const Description = ({ children, lineClamp }: PropsWithChildren<{ lineClamp?: number }>) => (
  <p
    className={`${style.cardDescription} ${lineClamp ? `line-clamp-${String(lineClamp)}` : ''}`}
  >
    {children}
  </p>
);
