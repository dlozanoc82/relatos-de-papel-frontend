interface SpecificationRowProps {
  label: string;
  value: string | number;
}

// Fila de características
export const SpecificationRow = ({ label, value }: SpecificationRowProps) => (
  <div className="book-specification-row">
    <dt className="book-specification-label">{label}</dt>
    <dd className="book-specification-value">{value}</dd>
  </div>
);
