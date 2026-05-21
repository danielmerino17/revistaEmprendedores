export default function TopicCard({ topic }) {
  return (
    <article className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:scale-[1.01] hover:shadow-md">
      <h3 className="text-lg font-semibold text-neutral-900">
        {topic.name}
      </h3>

      <p className="mt-3 text-sm leading-6 text-neutral-600">
        {topic.description}
      </p>
    </article>
  )
}