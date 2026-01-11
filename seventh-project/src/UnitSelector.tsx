const UnitSelector = ({
  unit,
  onUnitChange,
}: {
  unit: "Celsius" | "Fahrenheit";
  onUnitChange: (str: "Celsius" | "Fahrenheit") => void;
}) => {
  return (
    <div className="unit-selector">
      <label>
        <input
          type="radio"
          value="Celsius"
          checked={unit === "Celsius"}
          onChange={(e) =>
            onUnitChange(e.target.value as "Celsius" | "Fahrenheit")
          }
        />
        Celsius
      </label>
      <label>
        <input
          type="radio"
          value="Fahrenheit"
          checked={unit === "Fahrenheit"}
          onChange={(e) =>
            onUnitChange(e.target.value as "Celsius" | "Fahrenheit")
          }
        />
        Fahrenheit
      </label>
    </div>
  );
};

export default UnitSelector;
