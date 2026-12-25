export default function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="mt-0.5 text-sm text-white/65">{label}</dt>
      <dd className="text-xl font-semibold text-white">{value}</dd>
    </div>
  );
}
