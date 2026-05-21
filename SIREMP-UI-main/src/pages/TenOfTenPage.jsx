import SectionTitle from '../components/common/SectionTitle'

export default function TenOfTenPage() {
  return (
    <div className="space-y-6">
      <SectionTitle
        title="10 de 10"
        subtitle="Sección en construcción para contenidos destacados."
      />

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <p className="text-neutral-700">
          Aquí se mostrará el contenido de la sección 10 de 10.
        </p>
      </section>
    </div>
  )
}