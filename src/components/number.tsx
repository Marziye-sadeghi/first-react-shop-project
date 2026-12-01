type Props = {
  value: number;
  onChange: (value: number) => void;
};

export default function QuantitySelector({
  value,
  onChange,
}: Props) {
  return (
    <div className="quantity-box">
      <button
        onClick={() =>
          onChange(Math.max(1, value - 1))
        }
      >
        -
      </button>

      <span>{value}</span>

      <button
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}