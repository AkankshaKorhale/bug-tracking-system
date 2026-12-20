const slug = (text) => String(text).toLowerCase().replace(/\s+/g, '-');

export default function Badge({ value }) {
  return <span className={`badge badge-${slug(value)}`}>{value}</span>;
}
