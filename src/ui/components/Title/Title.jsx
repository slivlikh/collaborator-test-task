import style from './Title.module.css';

export const Title = ({ children }) => (
  <h1 className={style.title}>{children}</h1>
);
