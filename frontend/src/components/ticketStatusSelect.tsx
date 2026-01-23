type Props = {
  value: string;
  onChange: (value: string) => void;
  loading?: boolean;
};

export default function TicketStatusSelect({
  value,
  onChange,
  loading,
}: Props) {
  return (
    <select
      value={value}
      disabled={loading}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-md border px-3 py-1 text-sm"
    >
      <option value="OPEN">Open</option>
      <option value="IN_PROGRESS">In Progress</option>
      <option value="RESOLVED">Resolved</option>
    </select>
  );
}
