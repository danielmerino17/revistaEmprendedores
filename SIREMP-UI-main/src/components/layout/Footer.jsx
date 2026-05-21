export default function Footer() {
  return (
    <footer className="mt-12 border-t border-neutral-200 bg-[#f3f4f6]">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-12 lg:grid-cols-3">
          
          <section>
            <div className="flex items-center gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#B4001E] text-lg font-bold text-[#B4001E]">
                UNAM
              </div>

              <h2 className="text-2xl font-extrabold tracking-tight text-[#B4001E]">
                EMPRENDEDORES UNAM
              </h2>
            </div>

            <p className="mt-10 max-w-md text-[18px] leading-10 text-slate-600">
              Publicación académica de la Facultad de Contaduría y Administración,
              Universidad Nacional Autónoma de México.
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-extrabold uppercase tracking-wide text-black">
              Suscripción
            </h3>

            <div className="mt-4 h-[4px] w-56 bg-slate-300" />

            <p className="mt-10 max-w-md text-[18px] leading-9 text-slate-600">
              Mantente al día con nuestras últimas publicaciones y noticias.
            </p>

            <form className="mt-8 flex max-w-xl overflow-hidden rounded-lg border border-slate-300 bg-white">
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="w-full px-5 py-4 text-lg text-slate-700 outline-none placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="bg-[#B4001E] px-8 py-4 text-lg font-bold text-white transition hover:bg-[#8f0018]"
              >
                Unirse
              </button>
            </form>
          </section>

          <section>
            <h3 className="text-2xl font-extrabold uppercase tracking-wide text-black">
              Contacto
            </h3>

            <div className="mt-4 h-[4px] w-44 bg-slate-300" />

            <div className="mt-10 space-y-6 text-[18px] leading-9 text-slate-600">
              <p>Circuito Exterior s/n, Ciudad Universitaria</p>
              <p>Coyoacán, CP 04510, CDMX, México</p>
              <p>Email: revista.emprendedores@fca.unam.mx</p>
              <p>Tel: +52 (55) 5622 8332</p>
            </div>
          </section>
        </div>

        <div className="mt-16 border-t border-slate-300 pt-8">
          <div className="flex flex-col gap-6 text-slate-500 md:flex-row md:items-center md:justify-between">
            <p className="text-[16px]">
              © {new Date().getFullYear()} Universidad Nacional Autónoma de México (UNAM). Todos los derechos reservados.
            </p>

            <div className="flex flex-wrap gap-8 text-[16px]">
              <a href="#" className="transition hover:text-[#B4001E]">
                Aviso de Privacidad
              </a>
              <a href="#" className="transition hover:text-[#B4001E]">
                Mapa del Sitio
              </a>
              <a href="#" className="transition hover:text-[#B4001E]">
                OJS / PKP
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}