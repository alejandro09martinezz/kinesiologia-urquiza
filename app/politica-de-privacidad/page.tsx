import Link from "next/link";
import { Activity } from "lucide-react";

export const metadata = {
  title: "Política de Privacidad | Kinesiología Urquiza",
  description: "Política de privacidad y protección de datos personales de Kinesiología Urquiza.",
};

export default function PoliticaDePrivacidad() {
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
        <h1 className="text-4xl font-bold tracking-tight mb-2">Política de Privacidad</h1>
        <p className="text-neutral-400 text-sm mb-10">Última actualización: mayo de 2025</p>

        <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600 leading-relaxed">

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">1. Responsable del tratamiento</h2>
            <p>
              El responsable del tratamiento de los datos personales recabados a través del sitio web
              <strong> kinesiologia-urquiza.vercel.app</strong> es el consultorio <strong>Kinesiología Urquiza</strong>,
              con domicilio en Blanco Encalada 4876 8°A, Villa Urquiza, Ciudad Autónoma de Buenos Aires, Argentina.
            </p>
            <p>Contacto: <a href="mailto:consultas@kinesiologiaurquiza.com.ar" className="text-teal-600 hover:underline">consultas@kinesiologiaurquiza.com.ar</a> · WhatsApp: 11 2700-8371.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">2. Marco legal aplicable</h2>
            <p>
              El tratamiento de datos personales se rige por la <strong>Ley N° 25.326 de Protección de los Datos
              Personales</strong> de la República Argentina y su Decreto Reglamentario N° 1558/2001, así como por
              las disposiciones de la Dirección Nacional de Protección de Datos Personales (DNPDP).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">3. Datos que recopilamos</h2>
            <p>Este sitio web puede recopilar los siguientes datos:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>Datos de contacto:</strong> nombre, número de teléfono y mensaje, cuando el usuario inicia una conversación por WhatsApp o llama al consultorio desde el sitio.</li>
              <li><strong>Datos de navegación:</strong> dirección IP, tipo de navegador, páginas visitadas y tiempo de permanencia, recopilados de forma anónima y agregada mediante herramientas de analítica web.</li>
              <li><strong>Datos de salud:</strong> únicamente los que el propio paciente comunique voluntariamente al contactarse con el profesional.</li>
            </ul>
            <p className="mt-3">El sitio <strong>no utiliza formularios de registro</strong> ni almacena datos en bases de datos propias.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">4. Finalidad del tratamiento</h2>
            <p>Los datos personales se utilizan exclusivamente para:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Gestionar consultas y coordinar turnos de atención kinesiológica.</li>
              <li>Comunicarnos con el paciente en relación con su tratamiento.</li>
              <li>Mejorar la experiencia de navegación del sitio web.</li>
            </ul>
            <p className="mt-3">No se utilizan los datos para envíos de publicidad no solicitada ni se ceden a terceros con fines comerciales.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">5. Conservación de los datos</h2>
            <p>
              Los datos de contacto se conservan durante el tiempo necesario para la atención del paciente y,
              en el caso de datos de salud, conforme a los plazos establecidos por la normativa sanitaria vigente
              (Ley N° 26.529 de Derechos del Paciente). Los datos de navegación anónimos se conservan por un
              período máximo de 26 meses.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">6. Derechos del titular</h2>
            <p>
              De conformidad con el artículo 14 de la Ley N° 25.326, el titular de los datos tiene derecho a:
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>Acceso:</strong> conocer qué datos personales se tratan y su origen.</li>
              <li><strong>Rectificación:</strong> solicitar la corrección de datos inexactos o incompletos.</li>
              <li><strong>Supresión:</strong> requerir la eliminación de sus datos cuando no sean necesarios para la finalidad con que fueron recabados.</li>
              <li><strong>Confidencialidad:</strong> exigir el tratamiento reservado de sus datos de salud.</li>
            </ul>
            <p className="mt-3">
              Para ejercer cualquiera de estos derechos, el titular puede escribir a través de WhatsApp o al correo
              electrónico indicado en el punto 1. La <strong>DNPDP</strong> (www.argentina.gob.ar/aaip/datospersonales)
              es el organismo de control en la materia.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">7. Servicios de terceros</h2>
            <p>El sitio utiliza los siguientes servicios externos que pueden recopilar datos de navegación propios:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>WhatsApp (Meta Platforms Inc.):</strong> para gestión de consultas. Sujeto a la política de privacidad de WhatsApp.</li>
              <li><strong>Vercel Inc.:</strong> plataforma de hosting. Puede registrar datos de acceso al servidor.</li>
              <li><strong>Google Maps:</strong> usado como referencia de ubicación. Sujeto a la política de privacidad de Google.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">8. Cookies</h2>
            <p>
              Este sitio web no utiliza cookies propias de seguimiento o publicidad. Los servicios de terceros
              integrados (Google Maps, WhatsApp) pueden establecer cookies según sus propias políticas.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">9. Seguridad</h2>
            <p>
              Adoptamos medidas técnicas y organizativas razonables para proteger los datos frente a accesos no
              autorizados, pérdida o divulgación. El sitio opera bajo protocolo HTTPS.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">10. Modificaciones</h2>
            <p>
              Nos reservamos el derecho de actualizar esta política en cualquier momento. La versión vigente
              estará siempre disponible en esta página con la fecha de última actualización.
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
