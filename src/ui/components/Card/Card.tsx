import { type PropsWithChildren } from 'react';
import style from './Card.module.css';

export const Card = ({ children }: PropsWithChildren) => {
  return <div className={style.card}>{children}</div>;
};
