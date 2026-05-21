import SectionTitle from '../components/common/SectionTitle'

export default function BuzonPage() {
  return (
    <div className="space-y-6">
      <SectionTitle
        title="Buzón"
        subtitle="Espacio para contacto, comentarios y participación."
      />

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <p className="text-neutral-700">
          Aquí se mostrará el contenido de la sección Buzón.
        </p>
      </section>
    </div>
  )
}