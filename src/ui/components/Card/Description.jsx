import style from './Description.module.css';

export const Description = ({ children, lineClamp }) => (
  <p
    className={`${style.cardDescription} ${lineClamp && `line-clamp-${lineClamp}`}`}
  >
    {children}
  </p>
);
