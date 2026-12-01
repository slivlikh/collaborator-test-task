import { type PropsWithChildren } from 'react';
import style from './Title.module.css';

export const Title = ({ children }: PropsWithChildren) => (
  <h2 className={style.cardTitle}>{children}</h2>
);
