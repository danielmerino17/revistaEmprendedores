export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h2 className="text-3xl font-bold text-neutral-900">{title}</h2>
      {subtitle ? (
        <p className="mt-2 max-w-3xl text-neutral-600">
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}