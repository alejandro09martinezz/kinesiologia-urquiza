import Link from "next/link";
import { Activity } from "lucide-react";

export const metadata = {
  title: "Aviso Legal | Kinesiología Urquiza",
  description: "Aviso legal, titularidad del sitio y datos del profesional habilitado.",
};

export default function AvisoLegal() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans">
      {/* Header */}
      <header className="border-b border-neutral-100">
        <div className="container mx-auto px-6 h-16 flex items-center">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Activity className="w-5 h-5 text-teal-600" />
            <span className="font-bold text-lg tracking-tight">Kinesiología Urquiza</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-6 py-16 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Aviso Legal</h1>
        <p className="text-neutral-400 text-sm mb-10">Última actualización: mayo de 2025</p>

        <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600 leading-relaxed">

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">1. Titular del sitio web</h2>
            <p>
              El presente sitio web <strong>kinesiologia-urquiza.vercel.app</strong> es titularidad del
              consultorio <strong>Kinesiología Urquiza</strong>, con domicilio en Blanco Encalada 4876 8°A,
              Villa Urquiza, Ciudad Autónoma de Buenos Aires, Argentina.
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-3">
              <li><strong>Teléfono:</strong> 4522-0342</li>
              <li><strong>WhatsApp:</strong> 11 2700-8371</li>
              <li><strong>Horario de atención:</strong> Lunes a Viernes, 8:00 a 20:00 hs</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">2. Profesional responsable</h2>
            <p>
              La atención kinesiológica es brindada por profesional habilitado con matrícula vigente ante el
              <strong> Colegio de Kinesiólogos de la Ciudad Autónoma de Buenos Aires (CoKiBA)</strong>.
            </p>
            <p className="mt-2">
              <strong>Matrícula profesional:</strong> [N° de matrícula — completar]
            </p>
            <p className="mt-2">
              El ejercicio profesional se rige por la <strong>Ley N° 24.317</strong> de ejercicio de la
              kinesiología y fisiatría en la República Argentina, y las normas del CoKiBA.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">3. Objeto del sitio</h2>
            <p>
              Este sitio web tiene carácter exclusivamente informativo. Su contenido describe los servicios
              kinesiológicos ofrecidos, orienta al paciente sobre los tratamientos disponibles y facilita el
              contacto para la coordinación de turnos.
            </p>
            <p className="mt-2">
              La información publicada <strong>no constituye diagnóstico médico ni consejo terapéutico</strong>.
              Ningún contenido del sitio reemplaza la evaluación personalizada por parte del profesional de la
              salud habilitado.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">4. Limitación de responsabilidad</h2>
            <p>
              Kinesiología Urquiza no se responsabiliza por:
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>El uso que el visitante realice de la información publicada sin consulta profesional previa.</li>
              <li>Interrupciones o errores técnicos en la disponibilidad del sitio web.</li>
              <li>El contenido de sitios web de terceros enlazados desde este sitio.</li>
              <li>Daños derivados de virus u otros elementos tecnológicos introducidos por terceros.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">5. Propiedad intelectual</h2>
            <p>
              Todos los contenidos de este sitio web — textos, imágenes, logotipos, diseño y código fuente —
              son propiedad de Kinesiología Urquiza o de sus respectivos autores, y están protegidos por la
              <strong> Ley N° 11.723</strong> de Propiedad Intelectual de la República Argentina.
            </p>
            <p className="mt-2">
              Queda prohibida la reproducción total o parcial de los contenidos sin autorización expresa y
              escrita del titular.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">6. Cobertura médica</h2>
            <p>
              La información sobre coberturas de obras sociales y prepagas publicada en este sitio es
              orientativa y puede estar sujeta a cambios sin previo aviso. Se recomienda verificar la
              cobertura vigente directamente con el profesional o con la entidad de salud correspondiente
              antes de iniciar el tratamiento.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">7. Legislación aplicable y jurisdicción</h2>
            <p>
              El presente aviso legal se rige por la legislación de la República Argentina. Para cualquier
              controversia derivada del uso de este sitio web, las partes se someten a la jurisdicción de
              los Tribunales Ordinarios de la Ciudad Autónoma de Buenos Aires, con renuncia expresa a
              cualquier otro fuero que pudiera corresponder.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">8. Contacto</h2>
            <p>
              Para cualquier consulta relacionada con este aviso legal, puede contactarnos a través de
              WhatsApp al <strong>11 2700-8371</strong> o por teléfono al <strong>4522-0342</strong>, en el
              horario de atención indicado.
            </p>
          </section>

        </div>

        <div className="mt-12 pt-8 border-t border-neutral-100">
          <Link href="/" className="text-teal-600 hover:underline text-sm font-medium">
            ← Volver al inicio
          </Link>
        </div>
      </main>
    </div>
  );
}
