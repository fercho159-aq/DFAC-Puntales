export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
  content: string;
}

const WA_CTA = 'https://wa.me/5215549414017?text=Hola,%20me%20interesa%20información%20sobre%20puntales%20para%20construcción.';

// Tabla de carga por altura de los 4 modelos DFAC. Valores de ficha técnica,
// tomados de src/lib/data.ts (loadTable). Si cambian las fichas, actualizar aquí.
const TABLA_CARGAS = `
      <div class="overflow-x-auto my-6">
        <table class="w-full border border-slate-200 rounded-lg text-sm">
          <thead class="bg-slate-100">
            <tr>
              <th class="p-3 text-left">Altura real de trabajo</th>
              <th class="p-3 text-left">Puntal ligero 1.80–3.00 m<br><span class="font-normal text-xs">tubo 56/48 mm</span></th>
              <th class="p-3 text-left">Puntal ligero 2.20–4.00 m<br><span class="font-normal text-xs">tubo 60/56 mm</span></th>
              <th class="p-3 text-left">B40 reforzado 2.31–4.00 m<br><span class="font-normal text-xs">tubo 76/60 mm</span></th>
              <th class="p-3 text-left">B50 extra fuerte 2.80–5.00 m<br><span class="font-normal text-xs">tubo 80/70 mm</span></th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">1.80 m</td><td class="p-3">2,639 kg</td><td class="p-3">—</td><td class="p-3">—</td><td class="p-3">—</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">2.00 m</td><td class="p-3">2,294 kg</td><td class="p-3">—</td><td class="p-3">—</td><td class="p-3">—</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">2.30 m</td><td class="p-3">1,735 kg</td><td class="p-3">2,313 kg</td><td class="p-3">3,059 kg</td><td class="p-3">—</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">2.50 m</td><td class="p-3">1,468 kg</td><td class="p-3">1,958 kg</td><td class="p-3">2,610 kg</td><td class="p-3">—</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">2.70 m</td><td class="p-3">1,259 kg</td><td class="p-3">1,678 kg</td><td class="p-3">2,238 kg</td><td class="p-3">—</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">2.80 m</td><td class="p-3">1,171 kg</td><td class="p-3">1,561 kg</td><td class="p-3">2,081 kg</td><td class="p-3">2,518 kg</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">3.00 m</td><td class="p-3">1,020 kg</td><td class="p-3">1,359 kg</td><td class="p-3">1,813 kg</td><td class="p-3">2,183 kg</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">3.50 m</td><td class="p-3">—</td><td class="p-3">999 kg</td><td class="p-3">1,332 kg</td><td class="p-3">1,588 kg</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">4.00 m</td><td class="p-3">—</td><td class="p-3">765 kg</td><td class="p-3">1,020 kg</td><td class="p-3">1,207 kg</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">4.50 m</td><td class="p-3">—</td><td class="p-3">—</td><td class="p-3">—</td><td class="p-3">949 kg</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">5.00 m</td><td class="p-3">—</td><td class="p-3">—</td><td class="p-3">—</td><td class="p-3">612 kg</td></tr>
          </tbody>
        </table>
        <p class="text-xs text-slate-500 mt-2">“—” = altura fuera del rango del modelo. Valores de ficha técnica DFAC conforme a UNE-EN 1065, para carga centrada, puntal vertical y plato base apoyado en firme. Si tu altura cae entre dos filas, usa la fila de <strong>mayor</strong> altura. Pídenos la ficha completa con valores cada 10 cm.</p>
      </div>`;

export const blogPosts: BlogPost[] = [
  {
    slug: 'puntales-para-construccion-en-ciudad-de-mexico',
    title: 'Puntales para Construcción en Ciudad de México: Guía Completa',
    description:
      'Conoce los factores clave para elegir puntales adecuados en la Ciudad de México: retos sísmicos, normativa local y logística urbana.',
    date: '2026-07-15',
    image: '/images/Galeria/puntales-almacen-1.jpeg',
    metaTitle:
      'Puntales para Construcción en Ciudad de México | DFAC Accesorios para Cimbra',
    metaDescription:
      'Guía completa sobre puntales para construcción en CDMX. Aprende a elegir el puntal correcto según la zona, tipo de obra y requisitos sísmicos de la Ciudad de México.',
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4">¿Por qué la Ciudad de México exige puntales de alta calidad?</h2>
      <p class="mb-4">
        La Ciudad de México es una de las zonas con mayor actividad sísmica del país. La combinación de suelo lacustre, alta densidad urbana y regulaciones estrictas hace que la selección de puntales para cimbra sea un paso crítico en cualquier proyecto de construcción. Desde obras residenciales en colonias como la Del Valle, Narvarte o la Roma, hasta desarrollos comerciales en Santa Fe o Polanco, contar con puntales certificados no es opcional: es una necesidad.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Factores a considerar al elegir puntales en CDMX</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Tipo de suelo:</strong> En delegaciones como Iztacalco, Iztapalapa y Tláhuac, el suelo arcilloso requiere especial atención al apuntalamiento para garantizar estabilidad durante el colado de losas.</li>
        <li><strong>Altura de entrepiso:</strong> Los proyectos en la Zona Metropolitana del Valle de México varían ampliamente en altura. DFAC ofrece puntales desde 1.80 m hasta 5.00 m para cubrir cualquier requerimiento.</li>
        <li><strong>Normativa sísmica:</strong> Las construcciones en la Ciudad de México deben cumplir con las Normas Técnicas Complementarias para Diseño por Sismo. Un puntal certificado bajo UNE-EN 1065 garantiza el factor de seguridad necesario.</li>
        <li><strong>Logística urbana:</strong> Las restricciones de circulación y estacionamiento en zonas céntricas de CDMX como el Centro Histórico, Cuauhtémoc o Benito Juárez hacen indispensable contar con un proveedor que ofrezca entregas programadas y eficientes.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Modelos de puntales recomendados para obras en la Ciudad de México</h2>
      <p class="mb-4">
        Para la mayoría de las obras residenciales y comerciales en CDMX, los puntales telescópicos ligeros de 1.80 a 3.00 m son la opción más versátil. Sin embargo, para proyectos de mayor envergadura como edificios de departamentos en Benito Juárez o naves industriales en Azcapotzalco, los puntales reforzados B40 y B50 ofrecen la capacidad de carga adicional que se necesita.
      </p>
      <p class="mb-4">
        Todos los modelos DFAC cuentan con ajuste cada 10 cm mediante pin de acero de 14 mm, lo que permite adaptar la altura de forma rápida y precisa en obra, reduciendo tiempos de montaje y optimizando la productividad del equipo de trabajo.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Entrega express en toda la Ciudad de México</h2>
      <p class="mb-4">
        DFAC cuenta con almacén propio en la colonia San Pedro Iztacalco, lo que nos permite realizar entregas en menos de 24 horas en toda la Ciudad de México y su Zona Metropolitana. Ya sea que tu obra esté en Coyoacán, Tlalpan, Miguel Hidalgo o Gustavo A. Madero, llevamos tus puntales directamente a pie de obra.
      </p>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">¿Necesitas puntales para tu obra en la Ciudad de México?</p>
        <p class="mb-4">Contáctanos por WhatsApp y recibe asesoría personalizada con cotización inmediata.</p>
        <a href="${WA_CTA}" target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">
          Cotizar por WhatsApp
        </a>
      </div>
    `,
  },
  {
    slug: 'renta-de-puntales-en-cdmx',
    title: 'Renta de Puntales en CDMX: Todo lo que Necesitas Saber',
    description:
      'Descubre las ventajas de rentar vs comprar puntales en la Ciudad de México, costos, tiempos de entrega y cobertura en la Zona Metropolitana.',
    date: '2026-07-28',
    image: '/images/Galeria/puntales-almacen-2.jpeg',
    metaTitle:
      'Renta de Puntales en CDMX | DFAC Accesorios para Cimbra',
    metaDescription:
      'Todo sobre la renta y venta de puntales en CDMX. Comparativa de costos, tiempos de entrega en la Zona Metropolitana y ventajas de trabajar con DFAC.',
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4">Renta vs. compra de puntales en la Ciudad de México</h2>
      <p class="mb-4">
        Cuando se planifica una obra en la Ciudad de México, una de las primeras decisiones es si conviene rentar o comprar los puntales. Ambas opciones tienen ventajas dependiendo del tipo de proyecto, la duración de la obra y la frecuencia con la que se utilizará el equipo.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Cuándo conviene comprar puntales?</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Obras recurrentes:</strong> Si tu constructora maneja varios proyectos al año en CDMX y la Zona Metropolitana, la compra de puntales es una inversión que se amortiza rápidamente.</li>
        <li><strong>Proyectos de larga duración:</strong> Desarrollos inmobiliarios de varios meses en zonas como Santa Fe, Insurgentes o Reforma hacen que la compra sea más económica que la renta prolongada.</li>
        <li><strong>Control total del material:</strong> Al ser propietario, decides cuándo, dónde y cómo se utilizan sin depender de disponibilidad de terceros.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Cuándo conviene rentar puntales?</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Obras puntuales:</strong> Si solo requieres puntales para una obra específica en Álvaro Obregón, Xochimilco o Milpa Alta, la renta evita una inversión inicial alta.</li>
        <li><strong>Proyectos con variación de altura:</strong> Cuando necesitas modelos diferentes para distintas etapas, la renta te permite cambiar de modelo sin comprar múltiples inventarios.</li>
        <li><strong>Presupuesto limitado:</strong> La renta distribuye el gasto en el tiempo, facilitando el flujo de efectivo del proyecto.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Logística de entrega en la Zona Metropolitana del Valle de México</h2>
      <p class="mb-4">
        Uno de los mayores retos al adquirir o rentar puntales en CDMX es la logística de entrega. Las restricciones vehiculares, los horarios de carga y descarga en colonias como Condesa, Juárez o Doctores, y el tráfico de la Zona Metropolitana pueden retrasar una obra si no se planifica correctamente.
      </p>
      <p class="mb-4">
        En DFAC entendemos estos desafíos. Por eso, desde nuestro almacén en Iztacalco coordinamos entregas en menos de 24 horas a cualquier punto de la Ciudad de México, Estado de México y municipios conurbados como Naucalpan, Tlalnepantla, Ecatepec y Nezahualcóyotl. Nuestro equipo de logística conoce las rutas y horarios permitidos para garantizar que tu material llegue a tiempo.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Cotización inmediata para tu proyecto en CDMX</h2>
      <p class="mb-4">
        Ya sea que necesites comprar o rentar, DFAC te ofrece cotización personalizada en minutos. Contamos con inventario permanente de puntales telescópicos en todos los modelos, listos para enviarse a tu obra en la Ciudad de México.
      </p>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">Solicita tu cotización de puntales en CDMX</p>
        <p class="mb-4">Escríbenos por WhatsApp, cuéntanos sobre tu proyecto y recibe precio y disponibilidad al momento.</p>
        <a href="${WA_CTA}" target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">
          Cotizar por WhatsApp
        </a>
      </div>
    `,
  },
  {
    slug: 'seguridad-en-obras-cdmx-puntales-certificados',
    title: 'Seguridad en Obras de la Ciudad de México con Puntales Certificados',
    description:
      'Aprende por qué los puntales certificados bajo norma UNE-EN 1065 son esenciales para la seguridad en construcciones de la Ciudad de México.',
    date: '2026-08-05',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.00 PM.jpeg',
    metaTitle:
      'Seguridad en Obras CDMX: Puntales Certificados | DFAC Accesorios para Cimbra',
    metaDescription:
      'Descubre por qué usar puntales certificados UNE-EN 1065 es fundamental para la seguridad en obras de la Ciudad de México. Factor de seguridad 1.7 y resistencia comprobada.',
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4">La seguridad en obras de CDMX no es negociable</h2>
      <p class="mb-4">
        La Ciudad de México concentra miles de obras activas en cualquier momento dado. Desde remodelaciones en departamentos de la colonia Nápoles hasta torres de uso mixto en Paseo de la Reforma, cada proyecto involucra riesgos que solo pueden mitigarse con equipo de calidad certificada. Los puntales, como elementos estructurales temporales que soportan el peso del concreto durante el fraguado, son uno de los componentes más críticos para la seguridad.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Qué significa la certificación UNE-EN 1065?</h2>
      <p class="mb-4">
        La norma europea UNE-EN 1065 establece los requisitos de diseño, fabricación y ensayo para puntales telescópicos de acero utilizados como apuntalamiento temporal en construcción. Los puntales DFAC están fabricados en Italia bajo esta norma, lo que garantiza:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Factor de seguridad de 1.7:</strong> La capacidad de carga indicada en la tabla técnica considera un margen de seguridad de 1.7 respecto al valor de ruptura, de acuerdo con el documento de certificación de fábrica.</li>
        <li><strong>Acero S235JR:</strong> Tipo de acero con límite elástico mínimo de 235 MPa, ideal para soportar las cargas dinámicas que se presentan durante el colado en obras de la Ciudad de México.</li>
        <li><strong>Soldadura certificada ISO 15613:2005:</strong> Cada puntal cuenta con registro de cualificación del proceso de soldadura (certificado No. P16W.0122), bajo regulación UNI EN 729-2:1996.</li>
        <li><strong>Prueba de humedad ASTM D2247-87:</strong> La pintura electrostática de los puntales ha sido probada en cámara de humedad, asegurando resistencia a la corrosión incluso en condiciones de obra en zonas de CDMX con alta humedad como Xochimilco o Tláhuac.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Riesgos de usar puntales sin certificación en CDMX</h2>
      <p class="mb-4">
        Utilizar puntales genéricos o sin respaldo de certificación en la Ciudad de México puede tener consecuencias graves:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Colapsos parciales o totales durante el colado, poniendo en riesgo la vida de los trabajadores.</li>
        <li>Deformaciones permanentes que comprometen la geometría de la losa y generan costos de reparación.</li>
        <li>Incumplimiento de la normativa local, lo que puede derivar en suspensiones de obra por parte de las autoridades delegacionales.</li>
        <li>Responsabilidad civil y penal para el director responsable de obra.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Construcción segura en CDMX con DFAC</h2>
      <p class="mb-4">
        En DFAC proporcionamos puntales con documentación técnica completa: tablas de carga por altura, certificados de fábrica y fichas técnicas. Esto te permite presentar documentación respaldada ante cualquier auditoría o inspección en tu obra de la Ciudad de México, ya sea en alcaldías como Cuauhtémoc, Benito Juárez, Miguel Hidalgo o Azcapotzalco.
      </p>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">Protege tu obra con puntales certificados</p>
        <p class="mb-4">Solicita información técnica y cotización de puntales certificados para tu proyecto en la Ciudad de México.</p>
        <a href="${WA_CTA}" target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">
          Solicitar información por WhatsApp
        </a>
      </div>
    `,
  },
  {
    slug: 'cimbra-y-puntales-zona-metropolitana-valle-de-mexico',
    title: 'Cimbra y Puntales para Edificación en la Zona Metropolitana del Valle de México',
    description:
      'Soluciones de cimbra y puntales para proyectos de gran escala en la Zona Metropolitana del Valle de México. Cobertura DFAC en CDMX y Estado de México.',
    date: '2026-08-10',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.01 PM.jpeg',
    metaTitle:
      'Cimbra y Puntales en Zona Metropolitana del Valle de México | DFAC',
    metaDescription:
      'Puntales y accesorios para cimbra en la Zona Metropolitana del Valle de México. Cobertura en CDMX, Naucalpan, Tlalnepantla, Ecatepec y más. Entrega en 24 horas.',
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4">La Zona Metropolitana del Valle de México: un mercado en constante construcción</h2>
      <p class="mb-4">
        La Zona Metropolitana del Valle de México (ZMVM) es el área urbana más grande del país, con más de 21 millones de habitantes distribuidos en 16 alcaldías de la Ciudad de México y decenas de municipios del Estado de México e Hidalgo. Esta concentración poblacional genera una demanda constante de vivienda, infraestructura comercial, equipamiento urbano y obras viales que requieren cimbra y puntales de alta calidad.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Proyectos que demandan puntales en la ZMVM</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Vivienda vertical:</strong> Torres de departamentos en desarrollos como los de Insurgentes, Reforma, Santa Fe y corredores urbanos de Naucalpan y Huixquilucan requieren puntales reforzados B40 y B50 para losas de entrepiso y estacionamientos subterráneos.</li>
        <li><strong>Infraestructura vial:</strong> Puentes vehiculares, distribuidores viales y pasos a desnivel en las principales vías de la Zona Metropolitana utilizan cimbra con puntales telescópicos para el colado de trabes y tableros.</li>
        <li><strong>Centros comerciales y corporativos:</strong> Proyectos en municipios como Tlalnepantla, Atizapán y Cuautitlán Izcalli demandan grandes volúmenes de puntales con entregas escalonadas para cumplir cronogramas ajustados.</li>
        <li><strong>Obra pública:</strong> Hospitales, escuelas, mercados y centros deportivos en las alcaldías de la Ciudad de México y los municipios del Estado de México son obras donde los puntales certificados son un requisito indispensable.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Sistema integral de cimbra DFAC</h2>
      <p class="mb-4">
        DFAC no solo ofrece puntales: proporcionamos un sistema completo de cimbra que incluye vigas H-20, juntas ortogonales y giratorias, tirantes tipo moño con y sin rondana de neopreno, y bandas de PVC para juntas de construcción. Este enfoque integral permite a las constructoras de la Zona Metropolitana del Valle de México resolver todas sus necesidades de cimbra con un solo proveedor, simplificando la logística y reduciendo costos.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Cobertura y logística en la Zona Metropolitana</h2>
      <p class="mb-4">
        Desde nuestro centro de distribución en la alcaldía Iztacalco, CDMX, realizamos entregas en toda la Zona Metropolitana del Valle de México. Nuestra cobertura incluye:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Ciudad de México:</strong> Las 16 alcaldías, incluyendo Cuauhtémoc, Benito Juárez, Miguel Hidalgo, Coyoacán, Tlalpan, Iztapalapa, Gustavo A. Madero y Azcapotzalco.</li>
        <li><strong>Estado de México:</strong> Naucalpan, Tlalnepantla, Ecatepec, Nezahualcóyotl, Huixquilucan, Atizapán de Zaragoza, Cuautitlán Izcalli, Tecámac, Chalco y Texcoco.</li>
        <li><strong>Entregas programadas:</strong> Coordinamos entregas en horarios que cumplan con las restricciones de circulación vehicular vigentes en la ZMVM, evitando retrasos y asegurando que el material esté en obra cuando se necesite.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Más de 10 años al servicio de la construcción en el Valle de México</h2>
      <p class="mb-4">
        Desde 2013, DFAC ha participado en cientos de proyectos a lo largo de la Zona Metropolitana del Valle de México. Empresas constructoras, residentes de obra y directores responsables confían en nosotros por la calidad certificada de nuestros productos, la rapidez en las entregas y el soporte técnico que ofrecemos en cada proyecto.
      </p>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">¿Tienes un proyecto en la Zona Metropolitana del Valle de México?</p>
        <p class="mb-4">Cuéntanos sobre tu obra y recibe una cotización personalizada con entrega garantizada en 24 horas.</p>
        <a href="${WA_CTA}" target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">
          Cotizar por WhatsApp
        </a>
      </div>
    `,
  },
  {
    slug: 'que-es-un-puntal-metalico-tipos-usos-capacidades',
    title: '¿Qué es un puntal metálico? Tipos, usos y capacidades (guía 2026)',
    description:
      'Guía completa 2026 sobre puntales metálicos: definición, tipos (italiano, español, telescópico), capacidades de carga, alturas y para qué obra sirve cada uno. Datos técnicos reales de DFAC.',
    date: '2026-11-02',
    image: '/images/Galeria/puntales-almacen-1.jpeg',
    metaTitle:
      '¿Qué es un puntal metálico? Tipos y capacidades 2026 | DFAC Puntales',
    metaDescription:
      'Puntal metálico: qué es, tipos (italiano, español, telescópico B40/B50), capacidades de 600 a 3,000 kg según altura y usos en obra. Guía DFAC para CDMX, Edomex y Querétaro.',
    content: `
      <p class="mb-4 text-lg bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
        <strong>En corto:</strong> Un puntal metálico es un elemento vertical de acero ajustable en altura que sostiene la cimbra durante el colado de losas, trabes y entrepisos. En México los más usados son el <strong>italiano o ligero</strong> (1.80–4.00 m) y el <strong>español o reforzado</strong> (B40/B50, 2.30–5.00 m). Según la ficha técnica de cada modelo DFAC, su capacidad va de unos <strong>3,000 kg recogido a 600–1,000 kg totalmente extendido</strong>.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Qué es exactamente un puntal metálico?</h2>
      <p class="mb-4">
        Un <strong>puntal metálico</strong> (también llamado puntal telescópico, puntal para cimbra o puntal de acero) es un elemento estructural temporal que transfiere al suelo la carga del concreto fresco mientras alcanza su resistencia. Está formado por un tubo exterior y uno interior que se ajustan con un pin de acero y una tuerca de regulación fina, permitiendo variar la altura cada 10 cm.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Tipos de puntales metálicos usados en México</h2>
      <div class="overflow-x-auto my-6">
        <table class="w-full border border-slate-200 rounded-lg text-sm">
          <thead class="bg-slate-100">
            <tr>
              <th class="p-3 text-left">Tipo</th>
              <th class="p-3 text-left">Altura típica</th>
              <th class="p-3 text-left">Carga (extendido → recogido)</th>
              <th class="p-3 text-left">Peso</th>
              <th class="p-3 text-left">Uso recomendado</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">Puntal italiano ligero</td><td class="p-3">1.80 – 3.00 m</td><td class="p-3">1,020 – 2,639 kg</td><td class="p-3">12 – 15 kg</td><td class="p-3">Vivienda, remodelación, entrepisos bajos</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">Puntal italiano ligero largo</td><td class="p-3">2.20 – 4.00 m</td><td class="p-3">765 – 2,313 kg</td><td class="p-3">15 – 18 kg</td><td class="p-3">Residencial medio, comercial pequeño</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">Puntal español B40 reforzado</td><td class="p-3">2.31 – 4.00 m</td><td class="p-3">1,020 – 3,059 kg</td><td class="p-3">18 – 22 kg</td><td class="p-3">Edificios 3-5 niveles, naves ligeras</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">Puntal español B50 extra fuerte</td><td class="p-3">2.80 – 5.00 m</td><td class="p-3">612 – 2,518 kg</td><td class="p-3">22 – 28 kg</td><td class="p-3">Naves industriales, plazas, puentes</td></tr>
          </tbody>
        </table>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Para qué sirve un puntal metálico en obra?</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Sostener la cimbra</strong> durante el colado y fraguado de losas, trabes y entrepisos.</li>
        <li><strong>Reapuntalar</strong> los niveles inferiores mientras el concreto alcanza su resistencia de diseño (típicamente 14–21 días).</li>
        <li><strong>Estabilizar temporalmente</strong> elementos estructurales durante demoliciones controladas o remodelaciones.</li>
        <li><strong>Sostener dalas, cornisas y voladizos</strong> en obras residenciales.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Cuánto resiste un puntal metálico?</h2>
      <p class="mb-4">
        La <strong>capacidad real</strong> de un puntal <em>disminuye con la altura</em> por el fenómeno de pandeo. Según su ficha técnica, un puntal B50 resiste 2,518 kg a 2.80 m, pero extendido a 5.00 m solo 612 kg. Siempre verifica la <strong>tabla de carga del fabricante</strong> antes de calcular tu apuntalamiento.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Preguntas frecuentes</h2>
      <div class="space-y-4">
        <div><p class="font-bold">¿Cuál es la diferencia entre puntal italiano y español?</p><p>El italiano es más ligero y pensado para alturas menores (hasta 4.00 m). El español es reforzado, llega a 5.00 m y, a la misma altura, soporta más carga. En CDMX el italiano domina obra residencial; el español se usa en comercial e industrial.</p></div>
        <div><p class="font-bold">¿Se puede rentar o solo comprar?</p><p>Ambas opciones. En DFAC manejamos venta y renta; la renta conviene para obras menores a 4 meses o con picos de demanda.</p></div>
        <div><p class="font-bold">¿Qué norma cumplen los puntales DFAC?</p><p>Nuestros puntales cumplen la referencia europea <strong>UNE-EN 1065</strong> de carga admisible y son compatibles con las Normas Técnicas Complementarias para Diseño y Construcción de Estructuras de Concreto de la CDMX.</p></div>
        <div><p class="font-bold">¿Cuántos puntales necesito por m² de losa?</p><p>Como regla rápida: 1 puntal cada 0.9 a 1.2 m² para losa de 10–12 cm de espesor. En la nota técnica de la semana 4 publicaremos la fórmula completa.</p></div>
      </div>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">¿Necesitas puntales en CDMX, Edomex o Querétaro?</p>
        <p class="mb-4">Equipo técnico DFAC con más de 15 años asesorando obras en la Zona Metropolitana y el Bajío. Entrega en 24 h.</p>
        <a href="${WA_CTA}" target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">Cotizar por WhatsApp</a>
      </div>
    `,
  },
  {
    slug: 'puntal-italiano-vs-espanol-diferencias-y-cual-elegir',
    title: 'Puntal italiano vs. español: diferencias, carga y cuál elegir',
    description:
      'Comparativa técnica 2026 entre el puntal italiano y el español: altura, carga admisible, peso, precio y caso de uso. Guía para elegir correctamente según tu obra en CDMX, Edomex o Bajío.',
    date: '2026-11-09',
    image: '/images/Galeria/puntales-almacen-2.jpeg',
    metaTitle:
      'Puntal italiano vs. español: cuál elegir en 2026 | DFAC Puntales',
    metaDescription:
      'Diferencias entre puntal italiano y español: alturas de 1.80–5.00 m, cargas de 600–3,000 kg según altura, peso y precio. Guía DFAC para elegir el correcto en CDMX y Querétaro.',
    content: `
      <p class="mb-4 text-lg bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
        <strong>En corto:</strong> El <strong>puntal italiano</strong> es más ligero (12–18 kg) y alcanza hasta 4.00 m; ideal para obra residencial y remodelación. El <strong>puntal español</strong> es reforzado (18–28 kg), llega hasta 5.00 m y, a la misma altura, soporta más carga (hasta 3,059 kg el B40 a 2.30 m); indicado para edificios, naves y obra industrial. La elección depende de la <strong>altura de entrepiso</strong> y la <strong>carga de la losa</strong>.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Tabla comparativa puntal italiano vs. español</h2>
      <div class="overflow-x-auto my-6">
        <table class="w-full border border-slate-200 rounded-lg text-sm">
          <thead class="bg-slate-100">
            <tr>
              <th class="p-3 text-left">Característica</th>
              <th class="p-3 text-left">Puntal italiano</th>
              <th class="p-3 text-left">Puntal español</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">Altura mínima</td><td class="p-3">1.80 m</td><td class="p-3">2.30 m</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">Altura máxima</td><td class="p-3">4.00 m</td><td class="p-3">5.00 m</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">Carga por ficha técnica (extendido → recogido)</td><td class="p-3">765 – 2,639 kg</td><td class="p-3">612 – 3,059 kg</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">Carga a 3.00 m</td><td class="p-3">1,020 – 1,359 kg</td><td class="p-3">1,813 – 2,183 kg</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">Peso</td><td class="p-3">12 – 18 kg</td><td class="p-3">18 – 28 kg</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">Diámetro del tubo exterior</td><td class="p-3">56–60 mm</td><td class="p-3">76–80 mm</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">Facilidad de manejo</td><td class="p-3">Alta (1 operario)</td><td class="p-3">Media (puede requerir 2)</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">Mejor uso</td><td class="p-3">Vivienda, locales, remodelación</td><td class="p-3">Edificios, naves, obra industrial</td></tr>
          </tbody>
        </table>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Cuándo elegir puntal italiano?</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Entrepisos de <strong>2.40 a 3.20 m</strong> (la mayoría de la vivienda en CDMX).</li>
        <li>Obras cortas o flotillas con <strong>rotación alta</strong> entre proyectos.</li>
        <li>Trabajo donde pesa la <strong>maniobrabilidad</strong>: remodelación, colonias con acceso limitado como Roma, Condesa, Narvarte o Coyoacán centro.</li>
        <li>Presupuestos ajustados: su costo es <strong>15–25 % menor</strong> que el español equivalente.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Cuándo elegir puntal español?</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Entrepisos <strong>mayores a 3.50 m</strong>: edificios en Santa Fe, Interlomas, Polanco, Querétaro norte.</li>
        <li>Losas con espesor <strong>mayor a 15 cm</strong> o con carga viva alta (naves industriales, bodegas, estacionamientos).</li>
        <li>Obras con <strong>plan de reapuntalamiento</strong> extendido, donde el equipo permanece cargando varios meses.</li>
        <li>Proyectos que exigen <strong>certificación EN 1065 clase D o superior</strong>.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Impacto del pandeo en la capacidad real</h2>
      <p class="mb-4">
        Aunque la ficha de un puntal español B50 indique 2,518 kg a 2.80 m, cuando se extiende a <strong>5.00 m</strong> su capacidad cae a <strong>612 kg</strong> por pandeo. El italiano también lo sufre: el ligero de 1.80–3.00 m pasa de 2,639 kg recogido a 1,020 kg a 3.00 m. <em>Regla práctica DFAC:</em> deja un <strong>20 % de holgura</strong> entre la carga de diseño y la carga admisible del puntal a su altura real.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Preguntas frecuentes</h2>
      <div class="space-y-4">
        <div><p class="font-bold">¿Cuál es más barato, el italiano o el español?</p><p>El italiano. En renta cuesta 15–25 % menos por unidad; en venta, aproximadamente 20 % menos.</p></div>
        <div><p class="font-bold">¿Puedo mezclar ambos tipos en una misma obra?</p><p>Sí, siempre que el cálculo estructural lo contemple y cada zona reciba el puntal con la carga admisible adecuada a su altura.</p></div>
        <div><p class="font-bold">¿Cuál dura más?</p><p>El español por ser más robusto. Con mantenimiento básico (limpieza, engrase del tornillo, revisión del pin) un puntal DFAC supera los 8 años de vida útil.</p></div>
        <div><p class="font-bold">¿Cuál recomienda DFAC para una casa de 2 niveles en CDMX?</p><p>Italiano ligero de 2.20–4.00 m: a 2.70–3.00 m, la altura de entrepiso residencial más común, su ficha da 1,359–1,678 kg y es la opción más eficiente. Si el entrepiso no pasa de 2.70 m, el de 1.80–3.00 m también funciona.</p></div>
      </div>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">¿Dudas sobre qué puntal conviene a tu obra?</p>
        <p class="mb-4">Equipo técnico DFAC — más de 15 años asesorando obras en CDMX, Estado de México y Querétaro. Te ayudamos a elegir y cotizar.</p>
        <a href="${WA_CTA}" target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">Cotizar por WhatsApp</a>
      </div>
    `,
  },
  {
    slug: 'renta-de-puntales-en-cdmx-precios-cobertura-tiempos',
    title: 'Renta de puntales en CDMX: precios 2026, cobertura y tiempos de entrega',
    description:
      'Renta de puntales metálicos en CDMX 2026: precios por pieza, zonas de cobertura en las 16 alcaldías y Zona Metropolitana, tiempos de entrega en 24 h y requisitos. Guía DFAC.',
    date: '2026-11-16',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.00 PM.jpeg',
    metaTitle:
      'Renta de Puntales en CDMX 2026: precios y cobertura | DFAC Puntales',
    metaDescription:
      'Renta de puntales en CDMX 2026 desde $12 MXN/día. Cobertura en las 16 alcaldías y ZMVM, entrega en 24 h. Precios por tipo, requisitos y cotización WhatsApp.',
    content: `
      <p class="mb-4 text-lg bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
        <strong>En corto:</strong> La <strong>renta de puntales en CDMX</strong> en 2026 va de <strong>$12 a $28 MXN por pieza al día</strong> según tipo (italiano ligero, estándar o español reforzado). DFAC entrega en <strong>24 horas</strong> en las 16 alcaldías de la Ciudad de México y en los municipios conurbados del Estado de México, con plazos mínimos de renta de 15 días y descuentos por volumen desde 100 piezas.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Precios de renta 2026 (por pieza / día)</h2>
      <div class="overflow-x-auto my-6">
        <table class="w-full border border-slate-200 rounded-lg text-sm">
          <thead class="bg-slate-100">
            <tr>
              <th class="p-3 text-left">Tipo de puntal</th>
              <th class="p-3 text-left">Precio pieza / día</th>
              <th class="p-3 text-left">Precio pieza / mes</th>
              <th class="p-3 text-left">Depósito en garantía</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">Italiano ligero 1.80–3.00 m</td><td class="p-3">$12 – $15</td><td class="p-3">$280 – $360</td><td class="p-3">$600 / pieza</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">Italiano estándar 2.00–3.50 m</td><td class="p-3">$15 – $18</td><td class="p-3">$360 – $440</td><td class="p-3">$700 / pieza</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">Español B40 2.50–4.00 m</td><td class="p-3">$20 – $24</td><td class="p-3">$500 – $600</td><td class="p-3">$900 / pieza</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">Español B50 3.00–5.00 m</td><td class="p-3">$24 – $28</td><td class="p-3">$600 – $700</td><td class="p-3">$1,100 / pieza</td></tr>
          </tbody>
        </table>
        <p class="text-xs text-slate-500 mt-2">Precios de referencia 2026. Descuentos aplicables desde 100 piezas o contrato por 60+ días. Cotización final vía WhatsApp.</p>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">Cobertura de entrega en CDMX y Zona Metropolitana</h2>
      <p class="mb-4">DFAC entrega en <strong>24 horas hábiles</strong> en las siguientes zonas:</p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>CDMX — 16 alcaldías:</strong> Álvaro Obregón, Azcapotzalco, Benito Juárez, Coyoacán, Cuajimalpa, Cuauhtémoc, Gustavo A. Madero, Iztacalco, Iztapalapa, La Magdalena Contreras, Miguel Hidalgo, Milpa Alta, Tláhuac, Tlalpan, Venustiano Carranza y Xochimilco.</li>
        <li><strong>Estado de México (ZMVM):</strong> Naucalpan, Tlalnepantla, Ecatepec, Nezahualcóyotl, Cuautitlán Izcalli, Atizapán, Tultitlán, Huixquilucan, Tecámac, Chalco, Ixtapaluca y Texcoco.</li>
        <li><strong>Entregas express (mismo día):</strong> disponibles para pedidos confirmados antes de las 11:00 h dentro de Benito Juárez, Cuauhtémoc, Iztacalco y Álvaro Obregón.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Cuándo conviene rentar vs. comprar puntales en CDMX?</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Rentar:</strong> obras menores a 4 meses, proyectos únicos, picos de demanda, constructoras sin almacén.</li>
        <li><strong>Comprar:</strong> flotillas de renta, constructoras con 3+ obras simultáneas, proyectos que superan 6 meses.</li>
        <li><strong>Mixto (recomendado DFAC):</strong> comprar el 60 % del equipo base y rentar el 40 % de pico. Optimiza inversión y evita tiempo muerto.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Requisitos para rentar puntales con DFAC</h2>
      <ol class="list-decimal pl-6 mb-4 space-y-2">
        <li>Contrato firmado (persona física o moral) con dirección de obra.</li>
        <li>Depósito en garantía reembolsable al devolver el equipo completo y en buen estado.</li>
        <li>Mínimo <strong>15 días de renta</strong> por contrato.</li>
        <li>Pago semanal, quincenal o mensual según duración de obra.</li>
      </ol>

      <h2 class="text-2xl font-bold mt-8 mb-4">Preguntas frecuentes sobre renta de puntales en CDMX</h2>
      <div class="space-y-4">
        <div><p class="font-bold">¿Cuánto cuesta rentar 100 puntales italianos por un mes en CDMX?</p><p>Aproximadamente <strong>$36,000 – $44,000 MXN</strong> para italiano estándar, más depósito reembolsable. Cotización exacta por WhatsApp.</p></div>
        <div><p class="font-bold">¿En cuánto tiempo entregan?</p><p>24 horas hábiles en CDMX y ZMVM. Entrega express el mismo día en las alcaldías centrales si confirmas antes de las 11:00 h.</p></div>
        <div><p class="font-bold">¿Qué pasa si se daña una pieza?</p><p>Se descuenta del depósito el costo de reparación o reposición a precio DFAC (sin sobreprecio comercial).</p></div>
        <div><p class="font-bold">¿Hay descuento por volumen?</p><p>Sí. Desde 100 piezas el descuento parte en 8 % y escala hasta 20 % en pedidos mayores a 500 piezas con contrato de 60+ días.</p></div>
        <div><p class="font-bold">¿Rentan fuera de CDMX?</p><p>Sí, cubrimos Estado de México y Querétaro. Para cotización en Bajío consulta nuestra nota específica (próxima publicación).</p></div>
      </div>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">¿Listo para rentar puntales en CDMX?</p>
        <p class="mb-4">Equipo técnico DFAC — más de 15 años con cobertura total en las 16 alcaldías y ZMVM. Entrega 24 h.</p>
        <a href="${WA_CTA}" target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">Cotizar renta por WhatsApp</a>
      </div>
    `,
  },
  {
    slug: 'cuantos-puntales-por-m2-de-losa',
    title: '¿Cómo calcular cuántos puntales necesito por m² de losa? (Fórmula 2026)',
    description:
      'Fórmula práctica 2026 para calcular la cantidad de puntales metálicos por m² de losa según espesor, altura y tipo de concreto. Ejemplos reales de obras en CDMX, Edomex y Querétaro.',
    date: '2026-11-23',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.01 PM.jpeg',
    metaTitle: 'Cómo calcular puntales por m² de losa 2026 | DFAC Puntales',
    metaDescription:
      'Fórmula simple para calcular puntales por m² de losa. Ejemplos de 10, 12, 15 y 20 cm de espesor. Guía DFAC para obras en CDMX, Edomex y Querétaro.',
    content: `
      <p class="mb-4 text-lg bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
        <strong>En corto:</strong> Como regla rápida, se coloca <strong>1 puntal cada 0.9 a 1.2 m²</strong> para losas residenciales de 10–12 cm. La fórmula exacta es <code>N = (Peso total losa × F.S.) / Carga admisible puntal</code>, donde el <strong>factor de seguridad recomendado por DFAC es 1.5</strong> y la carga admisible debe tomarse a la <em>altura real</em> a la que trabajará el puntal, no a su altura máxima.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Por qué el cálculo exacto importa?</h2>
      <p class="mb-4">
        En obra es común escuchar frases como <em>"con uno cada metro va sobrado"</em>. El problema es que un error del 20 % en la densidad de puntales puede significar <strong>un colapso parcial de la losa</strong> en el peor caso, o <strong>cientos de puntales rentados de más</strong> que encarecen el proyecto sin aportar seguridad. En obras residenciales en colonias como Del Valle, Narvarte, Portales (Benito Juárez) o Lindavista (Gustavo A. Madero) el ahorro por calcular correctamente llega al <strong>15–20 % del costo de apuntalamiento</strong>. En obras industriales en El Marqués, Corregidora o San Juan del Río (Querétaro), ese porcentaje se traduce en decenas de miles de pesos.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Fórmula paso a paso</h2>
      <ol class="list-decimal pl-6 mb-4 space-y-2">
        <li>Calcula el <strong>peso propio de la losa por m²</strong>: espesor (m) × 2,400 kg/m³ de concreto armado.</li>
        <li>Suma la <strong>carga viva de obra</strong>: 150 kg/m² por default (personal, carretillas, cimbra, concreto fresco en descarga).</li>
        <li>Multiplica por el <strong>área total de la losa</strong> en m² para obtener el peso total (kg).</li>
        <li>Aplica un <strong>factor de seguridad de 1.5</strong>.</li>
        <li>Divide entre la <strong>carga admisible del puntal a tu altura real</strong> (ver tabla DFAC abajo).</li>
        <li>Ajusta a una <strong>distribución regular</strong> (malla cuadrada o rectangular) para facilitar montaje.</li>
      </ol>

      <h2 class="text-2xl font-bold mt-8 mb-4">Tabla de carga por m² según espesor de losa</h2>
      <div class="overflow-x-auto my-6">
        <table class="w-full border border-slate-200 rounded-lg text-sm">
          <thead class="bg-slate-100">
            <tr>
              <th class="p-3 text-left">Espesor losa</th>
              <th class="p-3 text-left">Peso propio</th>
              <th class="p-3 text-left">+ Carga viva (150 kg/m²)</th>
              <th class="p-3 text-left">Carga total × F.S. 1.5</th>
              <th class="p-3 text-left">Tipo de obra típica</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">10 cm</td><td class="p-3">240 kg/m²</td><td class="p-3">390 kg/m²</td><td class="p-3">585 kg/m²</td><td class="p-3">Vivienda, remodelación</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">12 cm</td><td class="p-3">288 kg/m²</td><td class="p-3">438 kg/m²</td><td class="p-3">657 kg/m²</td><td class="p-3">Residencial medio</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">15 cm</td><td class="p-3">360 kg/m²</td><td class="p-3">510 kg/m²</td><td class="p-3">765 kg/m²</td><td class="p-3">Comercial, edificios 3–5 niveles</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">20 cm</td><td class="p-3">480 kg/m²</td><td class="p-3">630 kg/m²</td><td class="p-3">945 kg/m²</td><td class="p-3">Naves industriales, estacionamientos</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">25 cm</td><td class="p-3">600 kg/m²</td><td class="p-3">750 kg/m²</td><td class="p-3">1,125 kg/m²</td><td class="p-3">Puentes, losas de transferencia</td></tr>
          </tbody>
        </table>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">Carga admisible real del puntal según altura</h2>
      <p class="mb-4">La capacidad del puntal <em>cae con la altura</em> por pandeo. Usa los valores de ficha técnica de cada modelo DFAC:</p>
${TABLA_CARGAS}

      <h2 class="text-2xl font-bold mt-8 mb-4">Ejemplos reales de obras DFAC</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Casa habitación 100 m² × 10 cm, altura 2.70 m, Álvaro Obregón, CDMX.</strong> Carga total: 100 × 585 = 58,500 kg. Dividido entre 1,678 kg (puntal ligero 2.20–4.00 m a 2.70 m) = <strong>35 puntales</strong>, en malla de 1.70 × 1.70 m. Para seguridad práctica DFAC recomienda <strong>40–45 puntales</strong> (malla 1.50 × 1.50 m).</li>
        <li><strong>Edificio comercial 200 m² × 15 cm, altura 3.00 m, Naucalpan, Edomex.</strong> Carga total: 200 × 765 = 153,000 kg. Dividido entre 1,813 kg (B40 a 3.00 m) = <strong>85 puntales</strong>. Recomendado: <strong>100 puntales</strong> en malla 1.40 × 1.40 m con reapuntalamiento en nivel inferior.</li>
        <li><strong>Nave industrial 500 m² × 20 cm, altura 4.00 m, El Marqués, Querétaro.</strong> Carga total: 500 × 945 = 472,500 kg. Dividido entre 1,207 kg (B50 a 4.00 m) = <strong>392 puntales</strong>. Recomendado: <strong>450 puntales</strong> en malla 1.05 × 1.05 m.</li>
        <li><strong>Losa de transferencia 80 m² × 25 cm, altura 3.50 m, Interlomas, Huixquilucan.</strong> Carga total: 80 × 1,125 = 90,000 kg. Dividido entre 1,588 kg (B50 a 3.50 m) = <strong>57 puntales</strong>. Recomendado: <strong>65–70 puntales</strong> con doble puntal en zona de columnas.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Reglas rápidas para campo</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Losa de 10 cm</strong>, residencial: 1 puntal cada <strong>1.20 m²</strong> (malla 1.10 × 1.10 m).</li>
        <li><strong>Losa de 12 cm</strong>, residencial medio: 1 puntal cada <strong>1.00 m²</strong> (malla 1.00 × 1.00 m).</li>
        <li><strong>Losa de 15 cm</strong>, comercial: 1 puntal cada <strong>0.80 m²</strong> (malla 0.90 × 0.90 m).</li>
        <li><strong>Losa de 20+ cm</strong>, industrial: 1 puntal cada <strong>0.60 m²</strong> (malla 0.75 × 0.80 m).</li>
        <li><strong>Voladizos y bordes:</strong> siempre densifica al doble en los últimos 1.20 m del volado.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Errores comunes al calcular puntales</h2>
      <ol class="list-decimal pl-6 mb-4 space-y-2">
        <li><strong>Usar la carga máxima del catálogo</strong> en vez de la carga admisible a la altura real: con el puntal extendido, la capacidad real puede ser menos de la mitad de la anunciada.</li>
        <li><strong>Olvidar la carga viva de obra</strong>: pensar solo en el peso del concreto deja fuera 150–200 kg/m² de equipo y personal.</li>
        <li><strong>No considerar el reapuntalamiento</strong>: los niveles inferiores siguen cargando y también cuentan en el cálculo global.</li>
        <li><strong>Distribución irregular</strong>: una malla no uniforme concentra cargas y puede inducir el pandeo de puntales aislados.</li>
        <li><strong>Suelo de apoyo blando</strong>: sin durmientes de madera o plato base firme, el puntal pierde eficacia estructural.</li>
      </ol>

      <h2 class="text-2xl font-bold mt-8 mb-4">Preguntas frecuentes</h2>
      <div class="space-y-4">
        <div><p class="font-bold">¿Cuántos puntales necesito para una losa de 100 m² de 10 cm?</p><p>Entre <strong>35 y 45 puntales ligeros de 2.20–4.00 m</strong> a altura de 2.70 m. El rango superior deja holgura para carga viva variable y densificación en voladizos.</p></div>
        <div><p class="font-bold">¿Puedo usar la mitad si la losa es prefabricada?</p><p>No. Los sistemas prefabricados reducen volumen de concreto fresco pero el peso propio y la carga viva siguen presentes; el apuntalamiento se reduce solo <strong>10–20 %</strong>, no al 50 %.</p></div>
        <div><p class="font-bold">¿Cuánto tiempo se dejan los puntales después del colado?</p><p>La NTC-Concreto CDMX indica <strong>mínimo 14 días</strong> para losas residenciales y <strong>21 días</strong> para estructuras con cargas mayores, o hasta que el concreto alcance el 85 % de la resistencia de diseño (f'c).</p></div>
        <div><p class="font-bold">¿Qué pasa si pongo menos puntales de los calculados?</p><p>Riesgo real de <strong>flecha excesiva</strong> en la losa (ondulación visible), fisuras, o en caso crítico colapso parcial. En CDMX la Dirección de Obras de la alcaldía puede clausurar la obra si detecta apuntalamiento insuficiente en inspección.</p></div>
        <div><p class="font-bold">¿DFAC calcula puntales gratis por WhatsApp?</p><p>Sí. Envíanos planos, dimensiones de losa, altura de entrepiso y uso previsto y te mandamos cantidad y modelo recomendado sin costo, con cotización de renta o venta.</p></div>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">Cobertura DFAC para tu cálculo y entrega</h2>
      <p class="mb-4">
        Entregamos el equipo calculado en 24 horas hábiles en las 16 alcaldías de la Ciudad de México (Benito Juárez, Coyoacán, Tlalpan, Álvaro Obregón, Iztapalapa, Gustavo A. Madero, entre otras) y en los municipios conurbados del Estado de México: Naucalpan, Tlalnepantla, Ecatepec, Nezahualcóyotl, Cuautitlán Izcalli, Atizapán, Huixquilucan, Tecámac, Chalco, Ixtapaluca y Texcoco. En Querétaro y el Bajío (Querétaro capital, El Marqués, Corregidora, San Juan del Río, Celaya, Irapuato y León) la entrega se concreta en 48 horas hábiles desde nuestro almacén en Querétaro.
      </p>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">¿Necesitas apoyo con el cálculo de tu obra?</p>
        <p class="mb-4">Equipo técnico DFAC — más de 15 años asesorando obras en CDMX, Estado de México y Querétaro. Envíanos planos o medidas y te hacemos el cálculo exacto sin costo.</p>
        <a href="${WA_CTA}" target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">Pedir cálculo gratis por WhatsApp</a>
      </div>
    `,
  },
  {
    slug: 'puntal-telescopico-para-losa-alturas-cargas',
    title: 'Puntal telescópico para losa: alturas, cargas y recomendaciones por tipo de obra',
    description:
      'Guía 2026 del puntal telescópico para losa: rango de alturas de 1.80 a 5.00 m, carga admisible real por altura, ajuste fino, mantenimiento y qué modelo usar según tu obra en CDMX, Edomex y Querétaro.',
    date: '2026-11-30',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.02 PM.jpeg',
    metaTitle:
      'Puntal telescópico para losa: alturas y cargas 2026 | DFAC Puntales',
    metaDescription:
      'Puntal telescópico para losa: alturas de 1.80–5.00 m, carga admisible real por altura, ajuste fino cada 10 cm y mantenimiento. Guía DFAC para obras en CDMX, Edomex y Querétaro.',
    content: `
      <p class="mb-4 text-lg bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
        <strong>En corto:</strong> El <strong>puntal telescópico para losa</strong> es un soporte vertical de acero ajustable en altura que sostiene la cimbra durante el colado. En DFAC cubrimos de <strong>1.80 a 5.00 m</strong> con una carga que, según la ficha técnica de cada modelo, va de <strong>612 kg</strong> (B50 totalmente extendido a 5.00 m) a <strong>3,059 kg</strong> (B40 a 2.30 m). La clave está en elegir el puntal por su <strong>carga admisible a la altura real</strong> —no a la máxima del catálogo— y respetar un margen de seguridad del 20 %.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Qué es un puntal telescópico y cómo funciona?</h2>
      <p class="mb-4">
        El <strong>puntal telescópico</strong> (también llamado puntal de losa o puntal de acero ajustable) se compone de dos tubos concéntricos: un tubo exterior fijo y un tubo interior que se desliza para ajustar la altura. El ajuste grueso se hace con un <strong>pin de acero de 14 mm</strong> que entra en perforaciones cada 10 cm, y el ajuste fino se logra con una <strong>tuerca de regulación</strong> roscada que permite elevar la carga milímetro a milímetro y nivelar la losa con precisión. Esta combinación es lo que hace al puntal telescópico insustituible en el colado de losas, trabes y entrepisos: un solo elemento se adapta a cualquier altura dentro de su rango.
    </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Tabla de alturas vs. carga admisible real</h2>
      <p class="mb-4">La capacidad del puntal <em>disminuye conforme se extiende</em> por el fenómeno de pandeo. Usa estos valores de referencia para seleccionar el modelo correcto según la altura de tu entrepiso:</p>
${TABLA_CARGAS}

      <h2 class="text-2xl font-bold mt-8 mb-4">Recomendaciones por tipo de obra</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Vivienda y remodelación (entrepiso 2.40–3.00 m):</strong> puntal ligero de 1.80–3.00 m o de 2.20–4.00 m. Es el más maniobrable para colonias con acceso limitado como Roma, Condesa, Narvarte o Coyoacán centro en CDMX.</li>
        <li><strong>Edificios de 3 a 5 niveles (entrepiso 3.00–4.00 m):</strong> puntal español B40. Resuelve losas de entrepiso y sótanos de estacionamiento en zonas como Naucalpan, Tlalnepantla o Benito Juárez.</li>
        <li><strong>Naves industriales y plazas (entrepiso 4.00–5.00 m):</strong> puntal español B50 reforzado. Indispensable en parques industriales de El Marqués, Corregidora y San Juan del Río en Querétaro.</li>
        <li><strong>Losas de transferencia y puentes:</strong> B50 con doble puntal en zonas de columna y durmientes de reparto de carga en la base.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Ajuste fino: cómo nivelar la losa con precisión</h2>
      <p class="mb-4">
        El <strong>ajuste fino</strong> es la ventaja decisiva del puntal telescópico frente a los apoyos de madera. Después de colocar el pin en la perforación más cercana a la altura requerida, se gira la tuerca de regulación para subir el tubo interior hasta tocar la cimbra con la presión justa. En obra se recomienda dejar la tuerca con <strong>al menos 3 a 4 vueltas de recorrido disponible</strong> hacia arriba y hacia abajo, de modo que se pueda compensar el asentamiento del concreto fresco y, al descimbrar, bajar la carga de forma gradual y controlada sin golpes que dañen la losa recién fraguada.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Mantenimiento del puntal telescópico</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Limpieza:</strong> retira el concreto adherido al tubo interior y a la rosca después de cada uso; el concreto seco traba el telescopaje y daña la tuerca.</li>
        <li><strong>Engrase:</strong> aplica grasa ligera a la rosca y al pin cada ciclo de obra para conservar el ajuste fino suave.</li>
        <li><strong>Revisión del pin:</strong> descarta pines deformados o con desgaste; un pin vencido es la causa número uno de fallas por deslizamiento del tubo interior.</li>
        <li><strong>Inspección de verticalidad:</strong> un puntal con el tubo torcido pierde capacidad de carga drásticamente y debe retirarse de servicio.</li>
        <li><strong>Pintura anticorrosiva:</strong> conserva la película electrostática; la corrosión reduce la sección de acero y, con ella, la carga admisible.</li>
      </ul>
      <p class="mb-4">
        Con este mantenimiento básico, un puntal DFAC supera los <strong>8 años de vida útil</strong> conservando su carga admisible nominal.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">El pandeo: por qué nunca uses la carga máxima del catálogo</h2>
      <p class="mb-4">
        Un puntal es, estructuralmente, una <strong>columna esbelta sometida a compresión</strong>, y como toda columna esbelta falla por <em>pandeo</em> antes que por aplastamiento del material. La carga crítica de pandeo es inversamente proporcional al cuadrado de la longitud (ley de Euler), por eso un puntal B50 que a 2.80 m resiste 2,518 kg cae a <strong>612 kg cuando se extiende a 5.00 m</strong>: la misma pieza, menos de una cuarta parte de la capacidad. <em>Regla práctica DFAC:</em> toma siempre la carga admisible a la <strong>altura real de trabajo</strong> y deja un <strong>20 % de holgura</strong> respecto a la carga de diseño.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Preguntas frecuentes</h2>
      <div class="space-y-4">
        <div><p class="font-bold">¿Cada cuánto se puede ajustar la altura de un puntal telescópico?</p><p>El ajuste grueso con pin es cada <strong>10 cm</strong>; entre esos escalones, la tuerca de regulación permite ajuste fino continuo de varios centímetros para nivelar la cimbra con exactitud.</p></div>
        <div><p class="font-bold">¿Por qué mi puntal resiste menos de lo que dice la etiqueta?</p><p>Porque la etiqueta suele indicar la carga a la altura mínima. A mayor extensión, la capacidad baja por pandeo. Consulta siempre la tabla de carga por altura.</p></div>
        <div><p class="font-bold">¿Cómo doy mantenimiento para que el ajuste fino no se trabe?</p><p>Limpia el concreto adherido tras cada uso y engrasa la rosca y el pin. El concreto seco en la tuerca es la causa más común de que el telescopaje se atore.</p></div>
        <div><p class="font-bold">¿Qué altura de puntal necesito para una casa habitación?</p><p>Para entrepisos residenciales de 2.70 a 3.00 m (lo habitual en CDMX), el puntal ligero de 2.20–4.00 m (1,359–1,678 kg a esa altura) es la opción más eficiente y económica.</p></div>
        <div><p class="font-bold">¿Rentan o venden puntales telescópicos?</p><p>Ambos. DFAC maneja venta y renta con mínimo de 15 días; entregamos en 24 h en CDMX y ZMVM, y en 48 h en Querétaro y el Bajío.</p></div>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">Cobertura DFAC</h2>
      <p class="mb-4">
        Entregamos puntales telescópicos en 24 horas hábiles en las 16 alcaldías de la Ciudad de México (Benito Juárez, Coyoacán, Tlalpan, Álvaro Obregón, Iztapalapa, Gustavo A. Madero, entre otras) y en los municipios conurbados del Estado de México: Naucalpan, Tlalnepantla, Ecatepec, Nezahualcóyotl, Cuautitlán Izcalli, Atizapán, Huixquilucan, Tecámac, Chalco, Ixtapaluca y Texcoco. En Querétaro y el Bajío (Querétaro capital, El Marqués, Corregidora, San Juan del Río, Celaya, Irapuato y León) la entrega se concreta en 48 horas hábiles desde nuestro almacén en Querétaro.
      </p>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">¿Necesitas puntales telescópicos para tu losa?</p>
        <p class="mb-4">Equipo técnico DFAC — más de 15 años asesorando obras en CDMX, Estado de México y Querétaro. Te ayudamos a elegir la altura y el modelo correctos y te cotizamos renta o venta al momento.</p>
        <a href="${WA_CTA}" target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">Cotizar por WhatsApp</a>
      </div>
    `,
  },
  {
    slug: 'carga-admisible-puntal-tabla-tecnica',
    title: 'Carga admisible de un puntal metálico: tabla técnica por altura (DFAC)',
    description:
      'Tabla técnica de carga admisible de puntales metálicos de 1.80 a 5.00 m para los puntales ligeros 1.80–3.00 y 2.20–4.00 m, B40 reforzado y B50 extra fuerte, con datos de ficha técnica. Explicación del pandeo con la fórmula de Euler, factor de seguridad y ejemplo de cálculo real para obras en CDMX, Edomex y Querétaro.',
    date: '2026-12-07',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.03 PM.jpeg',
    metaTitle:
      'Carga admisible de un puntal metálico: tabla por altura | DFAC',
    metaDescription:
      'Carga admisible de puntales metálicos por altura (1.80–5.00 m) en 4 modelos, pandeo explicado con la fórmula de Euler y ejemplo de cálculo de área tributaria. Tabla técnica DFAC.',
    content: `
      <p class="mb-4 text-lg bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
        <strong>En corto:</strong> La <strong>carga admisible de un puntal metálico</strong> es el peso máximo que puede soportar con seguridad <em>a una altura determinada</em>. No es un valor fijo: según su ficha técnica, un mismo puntal B50 admite <strong>2,518 kg a 2.80 m</strong> pero solo <strong>612 kg a 5.00 m</strong>, porque al extenderse se vuelve más esbelto y falla por <strong>pandeo</strong>. Para elegir bien, busca en la tabla la carga a tu <strong>altura real de trabajo</strong>, compárala con la carga de diseño de la losa (ya factorizada ×1.5) y deja un 20 % de holgura.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Qué es la carga admisible de un puntal?</h2>
      <p class="mb-4">
        En ingeniería de cimbra distinguimos tres valores que se confunden con frecuencia. La <strong>carga de falla</strong> es la que provoca el colapso del puntal en un ensayo de laboratorio. La <strong>carga característica</strong> es la que establece el fabricante a partir de esos ensayos conforme a la norma UNE-EN 1065. Y la <strong>carga admisible</strong> —la que importa en obra— es la carga característica dividida entre un factor de seguridad, es decir, lo que realmente puedes poner encima de cada puntal sin riesgo. Las cifras de este artículo provienen de la <strong>ficha técnica DFAC</strong> de cada modelo: tómalas como el máximo a esa altura, compáralas siempre con la carga de diseño ya factorizada (×1.5) y deja la holgura adicional del 20 %.
      </p>
      <p class="mb-4">
        El error más común es leer la capacidad impresa en la etiqueta o en el catálogo de un proveedor y aplicarla a cualquier altura. Ese número casi siempre corresponde a la <strong>extensión mínima</strong> del puntal, que es su condición más favorable.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Tabla técnica: carga admisible por altura y modelo</h2>
      <p class="mb-4">Valores de ficha técnica de los cuatro modelos DFAC, para puntal con plato base y cabezal correctamente apoyados, verticalidad dentro de tolerancia y pin original:</p>
${TABLA_CARGAS}

      <h2 class="text-2xl font-bold mt-8 mb-4">Pandeo y fórmula de Euler: por qué la carga baja con la altura</h2>
      <p class="mb-4">
        Un puntal trabaja como una <strong>columna esbelta a compresión</strong>. Cuando una columna es larga en relación con su sección, no falla porque el acero se aplaste, sino porque se “dobla” lateralmente de forma súbita: eso es el <strong>pandeo</strong>. Leonhard Euler describió en el siglo XVIII la carga a la que ocurre:
      </p>
      <p class="mb-4 text-center font-mono bg-slate-100 p-4 rounded-lg">P<sub>cr</sub> = π² · E · I / (K · L)²</p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>P<sub>cr</sub></strong>: carga crítica de pandeo.</li>
        <li><strong>E</strong>: módulo de elasticidad del acero (≈ 2.1 × 10⁶ kg/cm²).</li>
        <li><strong>I</strong>: momento de inercia de la sección del tubo; depende del diámetro y del espesor de pared. Por eso el puntal español, de tubo más robusto, resiste más que el italiano.</li>
        <li><strong>K</strong>: factor de longitud efectiva según cómo están restringidos los extremos (para un puntal articulado en base y cabezal, K ≈ 1).</li>
        <li><strong>L</strong>: longitud libre del puntal, es decir, la altura de trabajo.</li>
      </ul>
      <p class="mb-4">
        La clave está en el <strong>cuadrado de L</strong>: si duplicas la altura, la carga crítica teórica se divide entre cuatro. Las fichas DFAC lo confirman: el B40 pasa de 2.30 a 4.00 m (1.74 veces más largo) y su carga cae de 3,059 a 1,020 kg, prácticamente un tercio, justo lo que predice Euler (1 / 1.74² ≈ 0.33). En el B50 la última extensión cae incluso más que la teoría —de 949 kg a 4.50 m a 612 kg a 5.00 m— porque el traslape entre el tubo exterior y el interior es mínimo y la pieza pierde rigidez. Y como en obra ningún puntal queda perfectamente vertical, los valores de ficha siempre quedan por debajo del P<sub>cr</sub> teórico.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Ejemplo de cálculo con la tabla</h2>
      <p class="mb-4">Losa maciza de <strong>12 cm</strong> en una casa de Coyoacán con entrepiso de <strong>2.70 m</strong>, usando puntal ligero de 2.20–4.00 m:</p>
      <ol class="list-decimal pl-6 mb-4 space-y-2">
        <li><strong>Peso propio:</strong> 0.12 m × 2,400 kg/m³ = 288 kg/m².</li>
        <li><strong>Más carga viva de obra:</strong> 288 + 150 = 438 kg/m².</li>
        <li><strong>Carga de diseño (×1.5):</strong> 438 × 1.5 = 657 kg/m².</li>
        <li><strong>Carga del puntal a 2.70 m:</strong> la tabla tiene fila exacta = <strong>1,678 kg</strong>.</li>
        <li><strong>Holgura del 20 %:</strong> 1,678 × 0.8 ≈ 1,342 kg útiles por puntal.</li>
        <li><strong>Área tributaria máxima:</strong> 1,342 ÷ 657 ≈ <strong>2.0 m² por puntal</strong>, es decir, una retícula de aproximadamente <strong>1.40 × 1.40 m</strong>.</li>
      </ol>
      <p class="mb-4">
        Para 80 m² de losa resultan unos <strong>40 puntales</strong>, más refuerzo en voladizos y bajo trabes. Si el mismo proyecto se apuntalara con el B40 reforzado (2,238 kg a 2.70 m), la retícula podría abrirse a ~1.65 m y bastarían unos 30 puntales: menos piezas, pero más pesadas y de mayor costo de renta. Para el método completo revisa nuestra guía de <a href="/blog/cuantos-puntales-por-m2-de-losa" class="text-blue-600 underline">cuántos puntales por m² de losa</a>.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Factores que reducen la carga admisible en obra</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Falta de verticalidad:</strong> una inclinación de apenas 1–2° introduce flexión y reduce la capacidad de forma notable.</li>
        <li><strong>Apoyo sobre suelo blando:</strong> sin durmiente o plato base sobre firme, el puntal se hunde y descarga a sus vecinos, que quedan sobrecargados.</li>
        <li><strong>Pin no original o deformado:</strong> varillas improvisadas no tienen la resistencia a cortante del pin de acero de 14 mm.</li>
        <li><strong>Tubo golpeado, torcido u oxidado:</strong> cualquier abolladura o pérdida de sección por corrosión reduce el momento de inercia I y, con él, la carga crítica.</li>
        <li><strong>Carga excéntrica:</strong> un cabezal mal centrado bajo la viga madrina transmite momentos que el puntal no está diseñado para soportar.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Preguntas frecuentes</h2>
      <div class="space-y-4">
        <div><p class="font-bold">¿Cuánto peso aguanta un puntal metálico?</p><p>Depende del modelo y de la altura: según las fichas DFAC, de <strong>612 kg</strong> (B50 totalmente extendido a 5.00 m) hasta <strong>3,059 kg</strong> (B40 reforzado a 2.30 m). Siempre consulta la carga a tu altura real de trabajo.</p></div>
        <div><p class="font-bold">¿La carga admisible ya incluye factor de seguridad?</p><p>El factor de seguridad lo aplicas tú del lado de la carga: multiplica la carga de la losa por 1.5 antes de compararla con la ficha. Además, en DFAC recomendamos dejar un 20 % adicional de holgura para cubrir imperfecciones de montaje en obra.</p></div>
        <div><p class="font-bold">¿Qué pasa si mi altura está entre dos valores de la tabla?</p><p>Toma la fila de mayor altura. Por ejemplo, para 3.20 m usa el valor de 3.50 m. Interpolar hacia arriba deja al puntal del lado inseguro.</p></div>
        <div><p class="font-bold">¿Puedo usar dos puntales de baja capacidad en lugar de uno reforzado?</p><p>Sí, siempre que cada uno quede bien apoyado y reciba su parte de carga. Es habitual densificar la retícula con italianos en lugar de pasar a españoles, sobre todo en remodelaciones con acceso limitado.</p></div>
        <div><p class="font-bold">¿Sus puntales tienen ficha técnica con carga certificada?</p><p>Sí. Cada modelo DFAC cuenta con ficha técnica de carga por altura y te la enviamos junto con la cotización, útil para tu memoria de cálculo o para la supervisión de obra.</p></div>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">Cobertura DFAC</h2>
      <p class="mb-4">
        Entregamos puntales con ficha técnica en 24 horas hábiles en las 16 alcaldías de la Ciudad de México —Benito Juárez, Coyoacán, Tlalpan, Álvaro Obregón, Miguel Hidalgo, Iztapalapa, entre otras— y en Naucalpan, Tlalnepantla, Ecatepec, Nezahualcóyotl, Cuautitlán Izcalli, Atizapán, Huixquilucan, Tecámac, Chalco, Ixtapaluca y Texcoco en el Estado de México. En Querétaro capital, El Marqués, Corregidora, San Juan del Río, Celaya, Irapuato y León entregamos en 48 horas hábiles. Renta mínima de 15 días.
      </p>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">¿No sabes qué puntal aguanta tu losa?</p>
        <p class="mb-4">Equipo técnico DFAC — más de 15 años asesorando obras en CDMX, Estado de México y Querétaro. Mándanos espesor de losa y altura de entrepiso y te decimos el modelo y la cantidad exacta sin costo.</p>
        <a href="${WA_CTA}" target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">Calcular mi apuntalamiento por WhatsApp</a>
      </div>
    `,
  },
  {
    slug: 'renta-vs-compra-puntales-cdmx-2026',
    title: 'Renta vs. compra de puntales en CDMX: ¿cuál conviene más en 2026?',
    description:
      'Comparativo económico 2026 entre rentar y comprar puntales metálicos en CDMX: escenarios a 3, 6, 12 meses y flotilla permanente, punto de equilibrio, amortización fiscal y mantenimiento. Guía DFAC.',
    date: '2026-12-14',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.04 PM.jpeg',
    metaTitle:
      'Renta vs. compra de puntales CDMX 2026: ¿cuál conviene? | DFAC',
    metaDescription:
      'Renta o compra de puntales en CDMX 2026: tabla de costos a 3, 6 y 12 meses, punto de equilibrio en 5–7 meses, depreciación fiscal y costo real de mantenimiento. Guía DFAC.',
    content: `
      <p class="mb-4 text-lg bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
        <strong>En corto:</strong> En 2026, para una flotilla de 100 puntales italianos estándar en CDMX, <strong>rentar conviene hasta los 5–7 meses de obra</strong>; a partir de ahí la <strong>compra</strong> se amortiza y además queda inventario reutilizable. La decisión no depende solo del precio: también entran la amortización fiscal (<strong>10 % anual</strong> en MXN según LISR), el costo de mantenimiento (<strong>3–5 %</strong> del valor por año) y la rotación real entre obras. Esta guía trae tabla con el punto de equilibrio y una regla simple para no equivocarse.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Las dos preguntas que debes responder antes de decidir</h2>
      <p class="mb-4">
        Antes de comparar precios es útil fijar dos variables del proyecto:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Duración real del apuntalamiento:</strong> no solo el colado, también el reapuntalamiento. Una losa residencial en Del Valle o Narvarte libera el equipo en <strong>21–28 días</strong>; una nave industrial en Vallejo o en Cuautitlán Izcalli lo retiene <strong>4–8 meses</strong>.</li>
        <li><strong>Frecuencia de uso en el año:</strong> una constructora con 1 obra puntual al año no es el mismo caso que una con 3 obras simultáneas en Coyoacán, Tlalpan y Álvaro Obregón. Si el inventario queda en almacén más del 60 % del año, la compra pierde rentabilidad.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Tabla comparativa de costos 2026 (flotilla de 100 puntales italianos estándar)</h2>
      <p class="mb-4">Supuestos: puntal italiano estándar 2.00–3.50 m, precio promedio de renta $400 MXN/pieza/mes y precio promedio de compra $2,000 MXN/pieza (IVA incluido; valores de referencia DFAC 2026). En renta se agrega depósito reembolsable de $700 por pieza y flete único de $4,500 por viaje redondo dentro de CDMX.</p>
      <div class="overflow-x-auto my-6">
        <table class="w-full border border-slate-200 rounded-lg text-sm">
          <thead class="bg-slate-100">
            <tr>
              <th class="p-3 text-left">Escenario</th>
              <th class="p-3 text-left">Renta (100 piezas)</th>
              <th class="p-3 text-left">Compra (100 piezas)</th>
              <th class="p-3 text-left">Diferencia</th>
              <th class="p-3 text-left">¿Qué conviene?</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">Obra 3 meses</td><td class="p-3">$124,500</td><td class="p-3">$200,000</td><td class="p-3 text-green-700">−$75,500</td><td class="p-3"><strong>Rentar</strong></td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">Obra 6 meses</td><td class="p-3">$244,500</td><td class="p-3">$200,000</td><td class="p-3 text-red-700">+$44,500</td><td class="p-3"><strong>Comprar</strong> (queda inventario)</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">Obra 12 meses</td><td class="p-3">$484,500</td><td class="p-3">$200,000 + $10,000 mantenimiento</td><td class="p-3 text-red-700">+$274,500</td><td class="p-3"><strong>Comprar</strong> (claro)</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">Flotilla permanente (3+ obras/año)</td><td class="p-3">—</td><td class="p-3">$200,000 + mant. anual</td><td class="p-3">—</td><td class="p-3"><strong>Comprar</strong> + rentar picos</td></tr>
          </tbody>
        </table>
        <p class="text-xs text-slate-500 mt-2">Costos de referencia DFAC 2026. En renta se asume un flete de entrega y uno de recolección. Cotización puntual por WhatsApp.</p>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">Punto de equilibrio: ¿a partir de qué mes conviene comprar?</h2>
      <p class="mb-4">
        Con los supuestos de arriba, el <strong>punto de equilibrio está entre el mes 5 y el mes 7</strong> para una flotilla de italiano estándar. Para <strong>español B40 y B50</strong> (más caros en compra pero también más caros en renta) el equilibrio se corre a <strong>6–8 meses</strong>. Regla rápida DFAC: divide el precio de compra entre el precio de renta mensual; si el cociente es menor a los meses que vas a usar el equipo <em>en el próximo año</em>, compra.
      </p>
      <p class="mb-4">
        Un detalle que casi nadie suma: el <strong>valor residual</strong> del puntal al final de la obra. Un puntal DFAC bien mantenido conserva <strong>60–70 % de su valor</strong> a 3 años y <strong>35–45 %</strong> a 5 años en el mercado secundario de CDMX. Ese valor puede recuperarse revendiendo a otras constructoras o aportándolo como activo en la contabilidad.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Amortización fiscal y tratamiento contable</h2>
      <p class="mb-4">
        En México el Art. 34, fracción III de la Ley del ISR fija una tasa de depreciación del <strong>10 % anual</strong> para maquinaria y equipo no listado con una tasa específica, categoría en la que la autoridad ha ubicado a los puntales metálicos reutilizables cuando forman parte del activo fijo de la empresa constructora. Esto se traduce en:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Deducción anual:</strong> $20,000 MXN por cada $200,000 invertidos, durante 10 años.</li>
        <li><strong>Efecto en flujo:</strong> si tu ISR efectivo es 30 %, la deducción recupera ~$6,000/año en impuestos por cada $200,000 invertidos.</li>
        <li><strong>Renta 100 % deducible:</strong> en cambio, el gasto por renta se deduce al 100 % en el ejercicio en que se paga, sin plazo de 10 años.</li>
      </ul>
      <p class="mb-4">
        Por eso en empresas con utilidad baja o pérdida fiscal la renta es más eficiente en lo inmediato, mientras que en empresas con utilidad alta la compra permite construir un activo depreciable que reduce la base gravable a largo plazo. Consulta a tu contador para tu caso particular; esto no sustituye asesoría fiscal.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Costos de mantenimiento, almacenaje y pérdida</h2>
      <p class="mb-4">
        El error más común al estimar el costo real de comprar es olvidar los costos <em>después</em> de la compra:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Mantenimiento:</strong> limpieza, engrase de rosca y pin, pintura anticorrosiva. Entre <strong>3 % y 5 %</strong> del valor del equipo por año.</li>
        <li><strong>Almacenaje:</strong> un bodegón pequeño en la zona de Iztapalapa, Vallejo o Naucalpan ronda $8,000–$15,000 MXN/mes. Prorratea según el porcentaje del año que el equipo esté almacenado.</li>
        <li><strong>Pérdida y robo:</strong> en obras con flujo grande de personal se pierde en promedio <strong>2–4 % de piezas al año</strong>. Marca y numera cada puntal para reducirlo.</li>
        <li><strong>Transporte interno:</strong> entre obras cuesta $3,500–$6,000 por viaje en CDMX según zona.</li>
      </ul>
      <p class="mb-4">
        Para una flotilla de 100 puntales italianos ($200,000 de compra), el costo anual operativo típico queda en <strong>$18,000–$25,000 MXN</strong>, es decir, 9–12 % del valor del activo.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">La opción mixta: comprar base + rentar picos</h2>
      <p class="mb-4">
        En la práctica, 7 de cada 10 constructoras medianas con las que trabajamos en CDMX y la ZMVM eligen un <strong>esquema mixto</strong>: compran el equipo base que cubre 2 obras simultáneas promedio y rentan el 30–40 % adicional en los picos. Ventajas:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Reducen el capital inmovilizado respecto a comprar todo.</li>
        <li>Evitan pagar renta sobre el equipo que siempre está en uso.</li>
        <li>Pueden escalar hacia arriba sin esperar a cotizaciones nuevas.</li>
        <li>El equipo propio se usa en las obras largas; el rentado cubre proyectos cortos en Álvaro Obregón, Coyoacán, Tlalpan, Benito Juárez y municipios conurbados.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Cuándo definitivamente conviene rentar?</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Obra única menor a <strong>4 meses</strong>, sin perspectiva inmediata de otro proyecto que use el mismo modelo.</li>
        <li>Proyecto con necesidad de <strong>varios modelos</strong> en etapas distintas (italiano para losas de vivienda y luego B50 para una losa de transferencia).</li>
        <li>Empresa <strong>sin bodega propia</strong> o sin personal para mantenimiento.</li>
        <li>Contratistas que entran a obras en colonias de acceso complicado (Centro Histórico, Roma, Condesa) donde el flete por obra ya es caro de por sí y el almacén queda lejos.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Cuándo definitivamente conviene comprar?</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Constructora con <strong>3 o más obras al año</strong> y modelos repetibles.</li>
        <li>Empresa con <strong>almacén propio</strong> y cuadrilla de mantenimiento aunque sea a tiempo parcial.</li>
        <li>Proyectos de más de <strong>6 meses</strong> en obra pública (hospitales, escuelas, mercados en Iztapalapa, Gustavo A. Madero, Ecatepec, Nezahualcóyotl).</li>
        <li>Empresas con <strong>utilidad fiscal</strong> que pueden aprovechar la depreciación.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Preguntas frecuentes</h2>
      <div class="space-y-4">
        <div><p class="font-bold">¿Cuál es el punto de equilibrio exacto entre renta y compra?</p><p>Para italiano estándar a precios DFAC 2026, entre <strong>5 y 7 meses</strong>. Para español B40/B50, entre <strong>6 y 8 meses</strong>. El cálculo preciso depende del descuento por volumen que apliquemos a tu cotización.</p></div>
        <div><p class="font-bold">¿La renta es fiscalmente mejor que la compra?</p><p>Depende. La renta es 100 % deducible en el ejercicio; la compra se deprecia al 10 % anual. Para empresas con utilidad alta, la compra genera un activo útil varios años; para empresas con utilidad baja, la renta mejora el flujo.</p></div>
        <div><p class="font-bold">¿Qué pasa si compro y no uso los puntales un año?</p><p>Siguen depreciándose fiscalmente (sumas la deducción a tu ejercicio), pero pagas almacenaje y acumulas costo de oxidación si no se mantienen. Vender el excedente o rentarlo a terceros es común.</p></div>
        <div><p class="font-bold">¿DFAC recompra puntales de segunda?</p><p>Compramos en bloque flotillas de origen DFAC con menos de 5 años y en buen estado, a precio ajustado por desgaste. Pide valuación por WhatsApp.</p></div>
        <div><p class="font-bold">¿Puedo pasar de renta a compra a mitad de obra?</p><p>Sí. En DFAC aplicamos los pagos de renta de los últimos 2 meses como <strong>anticipo a la compra</strong>, previa firma de convenio. Útil cuando la obra se alarga más de lo previsto.</p></div>
        <div><p class="font-bold">¿Los puntales usados valen menos en obra?</p><p>No, siempre que conserven ficha técnica, pin original y verticalidad dentro de tolerancia. Su carga admisible es la misma de la tabla DFAC.</p></div>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">Cobertura DFAC</h2>
      <p class="mb-4">
        Entregamos puntales en renta o venta en 24 horas hábiles en las 16 alcaldías de la Ciudad de México —Benito Juárez, Coyoacán, Tlalpan, Álvaro Obregón, Iztapalapa, Gustavo A. Madero, Cuauhtémoc, Miguel Hidalgo, Azcapotzalco, entre otras— y en Naucalpan, Tlalnepantla, Ecatepec, Nezahualcóyotl, Cuautitlán Izcalli, Atizapán, Huixquilucan, Tecámac, Chalco, Ixtapaluca y Texcoco en el Estado de México. En Querétaro capital, El Marqués, Corregidora, San Juan del Río, Celaya, Irapuato y León entregamos en 48 horas hábiles desde nuestro almacén en Querétaro. Renta mínima de 15 días.
      </p>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">¿Rentar o comprar? Te ayudamos a decidir con números.</p>
        <p class="mb-4">Equipo técnico DFAC — más de 15 años asesorando constructoras en CDMX, Estado de México y Querétaro. Mándanos duración de obra y cantidad estimada y te preparamos el comparativo renta vs. compra en tu caso.</p>
        <a href="${WA_CTA}" target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">Pedir comparativo por WhatsApp</a>
      </div>
    `,
  },
  {
    slug: 'puntales-alvaro-obregon-coyoacan-tlalpan',
    title: 'Puntales para obra residencial en Álvaro Obregón, Coyoacán y Tlalpan',
    description:
      'Guía de apuntalamiento para casas y edificios residenciales en Álvaro Obregón, Coyoacán y Tlalpan: qué puntal usar según altura de entrepiso, retícula por espesor de losa, terreno y logística de entrega por colonia.',
    date: '2026-12-21',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.05 PM.jpeg',
    metaTitle:
      'Puntales en Álvaro Obregón, Coyoacán y Tlalpan',
    metaDescription:
      'Puntales para obra residencial en Pedregal, San Ángel, Coyoacán y Tlalpan: modelo según altura, retícula por espesor de losa y entrega en 24 h hábiles. Guía DFAC.',
    content: `
      <p class="mb-4 text-lg bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
        <strong>En corto:</strong> Para casas y edificios residenciales en <strong>Álvaro Obregón, Coyoacán y Tlalpan</strong>, con entrepisos de 2.40 a 2.80 m, el modelo más usado es el <strong>puntal ligero 1.80–3.00 m</strong> (1,259 kg a 2.70 m según ficha DFAC). Para dobles alturas, cubos de escalera y losas de más de 3 m se pasa al <strong>B40 reforzado</strong> o al <strong>B50 extra fuerte</strong>. Entregamos en <strong>24 horas hábiles</strong> en las tres alcaldías, con renta mínima de 15 días.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Por qué el sur de la CDMX tiene necesidades de apuntalamiento propias</h2>
      <p class="mb-4">
        Álvaro Obregón, Coyoacán y Tlalpan concentran buena parte de la obra residencial de la Ciudad de México: casas unifamiliares, ampliaciones de segundo y tercer nivel, y edificios de departamentos de 4 a 8 niveles. Aunque los tres comparten el tipo de proyecto, cada zona presenta retos distintos para el apuntalamiento:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Terreno muy variable:</strong> en el Pedregal de San Ángel, Jardines del Pedregal y partes de Tlalpan el suelo es roca volcánica, firme pero irregular; en otras colonias hay rellenos y terreno natural que se reblandece con la lluvia. El apoyo del puntal cambia de una obra a otra.</li>
        <li><strong>Calles angostas y zonas históricas:</strong> en San Ángel y el centro de Coyoacán hay calles empedradas, estacionamiento restringido y perímetros de monumentos históricos, lo que obliga a planear bien la descarga del equipo.</li>
        <li><strong>Fraccionamientos con acceso controlado:</strong> en Jardines del Pedregal, Fuentes de Tepepan y varias privadas de Tlalpan la entrada de camiones depende de horarios y del registro con la administración.</li>
        <li><strong>Arquitectura con dobles alturas:</strong> casas con vestíbulos, salas a doble altura y escaleras abiertas, donde el puntal estándar no alcanza.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Qué puntal usar según la altura del entrepiso?</h2>
      <p class="mb-4">
        La regla es elegir el modelo por la <strong>altura real de trabajo</strong> (de piso firme al fondo de la cimbra), no por la altura nominal del cuarto. La capacidad baja conforme el puntal se extiende, así que siempre consulta la fila de tu altura en la tabla de ficha técnica:
      </p>
      ${TABLA_CARGAS}
      <div class="overflow-x-auto my-6">
        <table class="w-full border border-slate-200 rounded-lg text-sm">
          <thead class="bg-slate-100">
            <tr>
              <th class="p-3 text-left">Caso típico en obra residencial</th>
              <th class="p-3 text-left">Altura real de trabajo</th>
              <th class="p-3 text-left">Modelo recomendado</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">Entrepiso de casa o departamento</td><td class="p-3">2.30–2.80 m</td><td class="p-3">Puntal ligero 1.80–3.00 m</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">Planta baja con plafón alto o comercio en PB</td><td class="p-3">3.00–3.50 m</td><td class="p-3">Puntal ligero 2.20–4.00 m o B40 reforzado</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">Losa de estacionamiento o sótano</td><td class="p-3">2.50–3.00 m con losa gruesa</td><td class="p-3">B40 reforzado 2.31–4.00 m</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">Doble altura, vestíbulo o cubo de escalera</td><td class="p-3">4.00–5.00 m</td><td class="p-3">B50 extra fuerte 2.80–5.00 m</td></tr>
          </tbody>
        </table>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Cada cuánto se coloca un puntal? Retícula por espesor de losa</h2>
      <p class="mb-4">
        Con el método de la <a href="/blog/cuantos-puntales-por-m2-de-losa" class="text-blue-700 underline">guía de cálculo de puntales por m²</a> (peso propio de 2,400 kg/m³ + 150 kg/m² de carga viva, por un factor de seguridad de 1.5) y las cargas de ficha DFAC, estos son ejemplos típicos para obra residencial:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Losa de 10 cm a 2.70 m con puntal ligero 1.80–3.00 m:</strong> carga de diseño (240 + 150) × 1.5 = 585 kg/m². 1,259 ÷ 585 ≈ <strong>2.1 m² por puntal</strong>, retícula de unos <strong>1.45 × 1.45 m</strong>.</li>
        <li><strong>Losa de 12 cm a 2.70 m con el mismo puntal:</strong> (288 + 150) × 1.5 = 657 kg/m². 1,259 ÷ 657 ≈ <strong>1.9 m² por puntal</strong>, retícula de unos <strong>1.38 × 1.38 m</strong>.</li>
        <li><strong>Losa de 12 cm en doble altura a 5.00 m con B50:</strong> el B50 baja a 612 kg a esa altura. 612 ÷ 657 ≈ <strong>0.93 m² por puntal</strong>, retícula de unos <strong>0.95 × 0.95 m</strong>. Por eso las dobles alturas consumen muchos más puntales por metro cuadrado.</li>
      </ul>
      <p class="mb-4">
        Son retículas máximas: bajo trabes, en voladizos y en zonas de descarga de concreto se agregan puntales. El cálculo definitivo lo valida el responsable estructural de la obra.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Recomendaciones por alcaldía y colonia</h2>
      <h3 class="text-xl font-semibold mt-6 mb-3">Álvaro Obregón: Pedregal, San Ángel, Jardines del Pedregal</h3>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>En suelo de roca volcánica, nivela el apoyo: el plato base debe asentar completo. Sobre roca irregular usa una cama de mortero pobre o un durmiente de madera para que el puntal quede vertical.</li>
        <li>Las residencias del Pedregal suelen tener dobles alturas y claros grandes: cotiza desde el inicio el B50 para esas zonas, no a mitad de obra.</li>
        <li>En Jardines del Pedregal registra el camión con la caseta y confirma el horario de acceso antes de programar la entrega.</li>
      </ul>
      <h3 class="text-xl font-semibold mt-6 mb-3">Coyoacán: centro, Del Carmen, Santa Catarina</h3>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>En el centro de Coyoacán y Del Carmen las calles son estrechas y empedradas. Pide entrega con unidad pequeña y ten lista la cuadrilla para descargar rápido.</li>
        <li>En obras dentro del perímetro histórico la remodelación de casonas suele implicar losas nuevas sobre muros existentes: apuntala también los muros viejos mientras fragua la losa.</li>
        <li>Donde el terreno natural es blando, nunca apoyes el puntal directo sobre tierra: usa durmiente de madera corrido bajo varias piezas.</li>
      </ul>
      <h3 class="text-xl font-semibold mt-6 mb-3">Tlalpan: centro, Fuentes de Tepepan, Coapa</h3>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>En la parte alta de Tlalpan hay terrenos con pendiente: el piso de apoyo cambia de nivel, así que un mismo tramo de losa puede requerir puntales de dos modelos distintos.</li>
        <li>En Fuentes de Tepepan y otros fraccionamientos cerrados aplica lo mismo que en el Pedregal: horario de acceso y registro del transporte.</li>
        <li>En Coapa y Villa Coapa predominan edificios de departamentos con entrepisos repetidos: el puntal ligero 1.80–3.00 m cubre la mayoría de los niveles y se rota de piso en piso.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Logística de entrega en el sur de la CDMX</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Tiempo:</strong> 24 horas hábiles en Álvaro Obregón, Coyoacán y Tlalpan, igual que en el resto de las 16 alcaldías.</li>
        <li><strong>Qué tener listo:</strong> dirección exacta con referencias, nombre de quien recibe, horario permitido por el fraccionamiento o la administración y espacio para descargar.</li>
        <li><strong>Accesorios:</strong> pide juntos platos, horquillas y crucetas; así evitas una segunda entrega en calles donde descargar cuesta trabajo.</li>
        <li><strong>Renta mínima:</strong> 15 días. Para un entrepiso residencial normalmente cubre colado y fraguado inicial; confirma con tu estructurista el tiempo de descimbrado.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Preguntas frecuentes</h2>
      <div class="space-y-4">
        <div><p class="font-bold">¿Qué puntal necesito para una casa en Coyoacán con entrepiso de 2.50 m?</p><p>El puntal ligero 1.80–3.00 m. A 2.50 m su ficha marca 1,468 kg, suficiente para losas residenciales con la retícula adecuada.</p></div>
        <div><p class="font-bold">¿Entregan puntales en Jardines del Pedregal y Fuentes de Tepepan?</p><p>Sí, en 24 horas hábiles. Solo necesitamos que nos indiques el horario de acceso del fraccionamiento y los datos para registrar el transporte.</p></div>
        <div><p class="font-bold">¿Puedo apoyar el puntal directamente sobre la roca del Pedregal?</p><p>Solo si el plato base asienta completo y el puntal queda vertical. Si la roca es irregular, nivela con mortero o durmiente de madera antes de colocarlo.</p></div>
        <div><p class="font-bold">¿Qué hago con una doble altura de 4.80 m?</p><p>Usa el B50 extra fuerte 2.80–5.00 m y una retícula más cerrada: a 5.00 m su carga de ficha es 612 kg, mucho menor que a 3 m.</p></div>
        <div><p class="font-bold">¿Cuál es la renta mínima?</p><p>15 días. Para obras más largas o con varios colados te armamos un programa de renta por etapas.</p></div>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">Cobertura DFAC</h2>
      <p class="mb-4">
        Además de Álvaro Obregón, Coyoacán y Tlalpan, entregamos en 24 horas hábiles en las 16 alcaldías de la Ciudad de México y en Naucalpan, Tlalnepantla, Ecatepec, Nezahualcóyotl, Cuautitlán Izcalli, Atizapán, Huixquilucan, Tecámac, Chalco, Ixtapaluca y Texcoco. En Querétaro y el Bajío entregamos en 48 horas hábiles. Si tienes dudas sobre capacidades, revisa la <a href="/blog/carga-admisible-puntal-tabla-tecnica" class="text-blue-700 underline">tabla técnica de carga admisible por altura</a> o el <a href="/#especificaciones" class="text-blue-700 underline">catálogo de modelos</a>.
      </p>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">¿Tu obra está en el sur de la CDMX?</p>
        <p class="mb-4">Equipo técnico DFAC — más de 15 años proveyendo puntales metálicos para obras residenciales, comerciales e industriales en CDMX, Estado de México y Querétaro. Mándanos colonia, altura de entrepiso y m² de losa, y te decimos modelo y cantidad.</p>
        <a href="${WA_CTA}" target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">Cotizar por WhatsApp</a>
      </div>
    `,
  },
  {
    slug: 'errores-comunes-apuntalar-losa',
    title: '7 errores comunes al apuntalar una losa (y cómo evitarlos)',
    description:
      'Los 7 errores más comunes al apuntalar una losa de concreto: suelo blando, altura incorrecta, falta de plato base, mal reapuntalamiento, retiro prematuro, puntales sin ficha y pandeo. Cómo detectarlos y corregirlos antes del colado.',
    date: '2026-12-28',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.06 PM.jpeg',
    metaTitle: '7 errores comunes al apuntalar una losa y cómo evitarlos',
    metaDescription:
      'Evita los 7 errores más comunes al apuntalar una losa: suelo blando, altura incorrecta, sin plato base, retiro prematuro y pandeo. Tabla de cargas por altura.',
    content: `
      <p class="mb-4 text-lg bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
        <strong>En corto:</strong> Los errores más comunes al <strong>apuntalar una losa</strong> son apoyar sobre suelo blando, elegir mal la altura del puntal, omitir el plato base, reapuntalar mal, retirar la cimbra antes de tiempo, usar puntales sin ficha técnica e ignorar el pandeo. Casi todos se evitan con una revisión antes del colado y con la <strong>carga de ficha a la altura real</strong>.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Resumen: errores de apuntalamiento, señales y corrección</h2>
      <div class="overflow-x-auto my-6">
        <table class="w-full border border-slate-200 rounded-lg text-sm">
          <thead class="bg-slate-100">
            <tr>
              <th class="p-3 text-left">Error</th>
              <th class="p-3 text-left">Señal en obra</th>
              <th class="p-3 text-left">Cómo evitarlo</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">1. Suelo blando</td><td class="p-3">La base se hunde o el puntal queda flojo</td><td class="p-3">Compactar y repartir con durmientes</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">2. Altura incorrecta</td><td class="p-3">Calzas de block o madera bajo el puntal</td><td class="p-3">Elegir el modelo por altura real de trabajo</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">3. Sin plato base</td><td class="p-3">El tubo apoya directo en el piso</td><td class="p-3">Plato completo, plano y centrado</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">4. Mal reapuntalamiento</td><td class="p-3">Puntales desfasados entre niveles</td><td class="p-3">Alinear ejes y seguir la secuencia del estructurista</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">5. Retiro prematuro</td><td class="p-3">Se descimbra por calendario, sin verificar resistencia</td><td class="p-3">Retirar con autorización del responsable estructural</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">6. Puntal sin ficha técnica</td><td class="p-3">Nadie sabe cuánto carga a esa altura</td><td class="p-3">Pedir la tabla de carga por altura</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">7. Ignorar el pandeo</td><td class="p-3">Misma retícula a 2.50 m que a 4.00 m</td><td class="p-3">Recalcular con la carga de esa altura</td></tr>
          </tbody>
        </table>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">Error 1: apoyar los puntales sobre suelo blando</h2>
      <p class="mb-4">
        Un puntal concentra en un área muy pequeña la carga de uno o más metros cuadrados de losa. Si debajo hay relleno suelto, tierra húmeda o una zanja recién tapada, la base se hunde. Ese puntal deja de cargar, sus vecinos reciben el peso extra y la cimbra pierde nivel durante el colado.
      </p>
      <p class="mb-4">
        <strong>Cómo evitarlo:</strong> compacta el terreno, coloca durmientes de madera corridos bajo varias piezas y mantén el agua fuera de la zona de apoyo. Si llovió después de montar, revisa todas las bases antes de colar.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Error 2: elegir un puntal de altura incorrecta</h2>
      <p class="mb-4">
        Cuando el puntal se queda corto, aparecen las calzas de block, tabique o polines apilados: apoyos inestables que nadie calculó. La altura que importa es la <strong>altura real de trabajo</strong>, del piso de apoyo a la parte inferior de la viga que recibe el cabezal, no la altura libre del plano.
      </p>
      <p class="mb-4">
        <strong>Cómo evitarlo:</strong> mide en varios puntos del piso, descuenta vigas y durmientes, y escoge un modelo cuyo rango cubra esa medida. Nuestra guía del <a href="/blog/puntal-telescopico-para-losa-alturas-cargas" class="text-blue-700 underline">puntal telescópico para losa</a> explica los rangos de cada uno.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Error 3: colocar el puntal sin plato base</h2>
      <p class="mb-4">
        El plato base reparte la carga y ayuda a mantener el tubo a plomo. Sin él, o con uno doblado, el puntal apoya en un borde y trabaja con carga excéntrica, una condición distinta a la de la ficha, que supone carga centrada y puntal vertical.
      </p>
      <p class="mb-4">
        <strong>Cómo evitarlo:</strong> aparta las piezas con plato faltante o deformado, asienta toda la superficie y verifica la verticalidad con nivel en dos caras. El plato no sustituye al durmiente: en terreno natural se usan ambos.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Error 4: reapuntalar mal los niveles inferiores</h2>
      <p class="mb-4">
        En un edificio, la losa recién colada descansa sobre puntales que a su vez se apoyan en la losa de abajo. Si esa losa aún es joven y se queda sin apoyo, recibe una carga para la que todavía no está lista. También es un error colocar los puntales de un nivel desfasados respecto a los del inferior, porque la carga cae a medio claro.
      </p>
      <p class="mb-4">
        <strong>Cómo evitarlo:</strong> define con el estructurista cuántos niveles permanecen apuntalados y en qué orden se liberan, alinea los puntales verticalmente y considera esas piezas desde el pedido.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Error 5: retirar la cimbra y los puntales antes de tiempo</h2>
      <p class="mb-4">
        Que el concreto se vea duro no significa que ya tenga la resistencia necesaria. El avance depende de la mezcla, la temperatura, el curado, el claro y las cargas que haya encima. Un retiro prematuro puede dejar fisuras, flechas permanentes o, en el peor caso, provocar un colapso.
      </p>
      <p class="mb-4">
        <strong>Cómo evitarlo:</strong> no uses un número fijo de días como único criterio. El responsable estructural autoriza el descimbrado con base en la resistencia alcanzada y en las NTC de Concreto de la CDMX. Afloja de forma gradual y evita almacenar material sobre la losa joven.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Error 6: usar puntales sin certificar o sin ficha técnica</h2>
      <p class="mb-4">
        Dos puntales que se ven iguales pueden tener distinto diámetro, espesor de tubo y capacidad. Sin ficha, el cálculo se vuelve una suposición. Lo mismo ocurre con piezas soldadas en obra, tubos abollados o varillas usadas en lugar del pin original.
      </p>
      <p class="mb-4">
        <strong>Cómo evitarlo:</strong> pide la tabla de carga por altura conforme a UNE-EN 1065, revisa cada pieza al recibirla y no mezcles modelos sin identificarlos. En la guía de <a href="/blog/seguridad-en-obras-cdmx-puntales-certificados" class="text-blue-700 underline">puntales certificados y seguridad en obra</a> hay más detalle.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Error 7: ignorar el pandeo del puntal a alturas grandes</h2>
      <p class="mb-4">
        Mientras más se extiende un puntal, más esbelto es y menos carga admite. Por eso no sirve preguntar solo “¿cuánto aguanta?”, sino “¿cuánto aguanta a mi altura?”. Estas son las cargas de ficha DFAC:
      </p>
${TABLA_CARGAS}
      <p class="mb-4">
        <strong>Ejemplo:</strong> una losa de 12 cm tiene una carga de diseño de (0.12 × 2,400 + 150) × 1.5 = <strong>657 kg/m²</strong>. Con el puntal ligero 2.20–4.00 m, el área máxima por pieza cambia así:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>A 2.30 m:</strong> 2,313 ÷ 657 ≈ 3.5 m² por puntal.</li>
        <li><strong>A 3.00 m:</strong> 1,359 ÷ 657 ≈ 2.1 m² por puntal.</li>
        <li><strong>A 4.00 m:</strong> 765 ÷ 657 ≈ 1.2 m² por puntal.</li>
      </ul>
      <p class="mb-4">
        Es el mismo puntal y la misma losa, pero a 4.00 m hacen falta cerca de tres veces más piezas que a 2.30 m. Son máximos teóricos: la separación también depende de las vigas y el triplay de la cimbra, y la valida el responsable estructural. Consulta el método completo en <a href="/blog/cuantos-puntales-por-m2-de-losa" class="text-blue-700 underline">cuántos puntales por m² de losa</a>.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Revisión rápida del apuntalamiento antes de colar</h2>
      <ol class="list-decimal pl-6 mb-4 space-y-2">
        <li>Bases sobre firme o durmiente, sin huecos ni agua.</li>
        <li>Puntales a plomo, con plato y cabezal centrados.</li>
        <li>Pines originales colocados y tuercas ajustadas.</li>
        <li>Retícula igual a la calculada, con refuerzo bajo trabes y en voladizos.</li>
        <li>Niveles inferiores reapuntalados y alineados.</li>
        <li>Una persona responsable de vigilar la cimbra durante el colado, desde un lugar seguro.</li>
      </ol>

      <h2 class="text-2xl font-bold mt-8 mb-4">Preguntas frecuentes</h2>
      <div class="space-y-4">
        <div><p class="font-bold">¿Cuál es el error más peligroso al apuntalar una losa?</p><p>No hay uno solo: los más delicados son los que dejan al sistema sin capacidad, como un apoyo que se hunde, un puntal sobrecargado por pandeo o un retiro prematuro. Suelen agravarse cuando coinciden.</p></div>
        <div><p class="font-bold">¿Puedo poner un puntal sobre blocks para ganar altura?</p><p>No es recomendable. El block puede romperse o desplazarse. Usa un modelo con el rango adecuado: para alturas de hasta 5.00 m está el B50 extra fuerte.</p></div>
        <div><p class="font-bold">¿Cuándo puedo quitar los puntales de una losa?</p><p>Cuando el responsable estructural confirme que el concreto tiene la resistencia necesaria para el claro y las cargas de tu obra. Los días transcurridos, por sí solos, no bastan.</p></div>
        <div><p class="font-bold">¿Qué hago si un puntal se afloja durante el colado?</p><p>Detén el vaciado en esa zona, aleja al personal y avisa al responsable de la obra. No entres bajo la losa a corregirlo hasta que se evalúe la estabilidad de la cimbra.</p></div>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">Cobertura DFAC</h2>
      <p class="mb-4">
        Entregamos puntales con ficha técnica en 24 horas hábiles en las 16 alcaldías de la Ciudad de México y en Naucalpan, Tlalnepantla, Ecatepec, Nezahualcóyotl, Cuautitlán Izcalli, Atizapán, Huixquilucan, Tecámac, Chalco, Ixtapaluca y Texcoco. En Querétaro y el Bajío, la entrega es en 48 horas. La renta mínima es de 15 días. Compara los modelos en las <a href="/#especificaciones" class="text-blue-700 underline">especificaciones técnicas</a>.
      </p>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">¿Quieres revisar tu apuntalamiento antes de colar?</p>
        <p class="mb-4">Equipo técnico DFAC — más de 15 años proveyendo puntales metálicos para obras en CDMX, Estado de México y Querétaro. Mándanos espesor de losa, altura real y m², y te orientamos sobre modelo y cantidad.</p>
        <a href="${WA_CTA}" target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">Consultar por WhatsApp</a>
      </div>
    `,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}
