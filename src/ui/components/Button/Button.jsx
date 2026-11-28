import style from './Button.module.css';

export const Button = ({ children, className, ...props }) => {
  return (
    <button {...props} className={`${className ?? ''} ${style.button}`}>
      {children}
    </button>
  );
};
