import style from './Title.module.css';

export const Title = ({ children }) => (
  <h2 className={style.cardTitle}>{children}</h2>
);
