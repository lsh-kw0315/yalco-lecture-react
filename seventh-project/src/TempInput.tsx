const TempInput = ({
  value,
  unit,
  onChange,
}: {
  value: number;
  unit: string;
  onChange: (num: number) => void;
}) => {
  return (
    <div className="temp-input">
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value as unknown as number)}
        placeholder={`In ${unit}`}
      />
      <span> {unit}</span>
    </div>
  );
};

export default TempInput;
