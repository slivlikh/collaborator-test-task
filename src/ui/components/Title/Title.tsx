import { type PropsWithChildren } from 'react'
import style from './Title.module.css';

export const Title = ({ children }: PropsWithChildren) => (
  <h1 className={style.title}>{children}</h1>
);
