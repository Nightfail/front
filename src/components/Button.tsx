import styles from './Button.module.css';

type ButtonProps = {
  text: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
};

function Button({
  text,
  onClick,
  className,
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const buttonClassName = [styles.button, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={buttonClassName}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
}

export default Button;
