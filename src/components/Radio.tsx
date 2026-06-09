interface RadioProps {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  label: string;
  disabled?: boolean;
}

export function Radio({ name, value, checked, onChange, label, disabled = false }: RadioProps) {
  return (
    <label className={`flex items-center gap-2 ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => !disabled && onChange(value)}
        disabled={disabled}
        className="sr-only peer"
      />
      <div className="relative flex items-center justify-center w-4 h-4 rounded-full border-2 border-muted-foreground/40 peer-checked:border-primary peer-checked:bg-primary/10 transition-colors">
        {checked && (
          <div className="w-2 h-2 rounded-full bg-primary" />
        )}
      </div>
      <span className="text-sm text-foreground">{label}</span>
    </label>
  );
}
