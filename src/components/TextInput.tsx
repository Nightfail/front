import styles from './TextInput.module.css';

type TextInputProps = {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  type?: 'text' | 'color' | 'number';
  onChange?: (value: string) => void;
  className?: string;
  name?: string;
  min?: number;
  max?: number;
  step?: number;
};

function TextInput({
  value,
  defaultValue,
  placeholder,
  type = 'text',
  onChange,
  className,
  name,
  min,
  max,
  step,
}: TextInputProps) {
  const inputClassName = [styles.input, className].filter(Boolean).join(' ');

  return (
    <input
      className={inputClassName}
      type={type}
      name={name}
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      placeholder={placeholder}
      min={min}
      max={max}
      step={step}
      onChange={
        onChange ? (event) => onChange(event.currentTarget.value) : undefined
      }
    />
  );
}

export default TextInput;
