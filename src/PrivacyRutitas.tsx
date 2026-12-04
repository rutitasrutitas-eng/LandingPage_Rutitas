import SiteFooter from './SiteFooter'
import './privacy-rutitas.css'

const topics = [
  ['responsable', 'Quién protege tus datos'],
  ['datos', 'Qué información tratamos'],
  ['finalidades', 'Para qué la usamos'],
  ['permisos', 'Ubicación y cámara'],
  ['compartir', 'Con quién se comparte'],
  ['seguridad', 'Almacenamiento y seguridad'],
  ['retencion', 'Conservación y eliminación'],
  ['derechos', 'Tus derechos'],
  ['contacto', 'Contacto de privacidad'],
  ['analitica', 'Analítica de la web'],
  ['cambios', 'Cambios al aviso'],
] as const

/**
 * Aviso de privacidad de trabajo de Rutitas.
 * No retirar la advertencia de borrador hasta validar identidad legal,
 * inventario de datos, proveedores, retenciones y flujo de borrado.
 */
export default function PrivacyRutitas() {
  return (
    <div className="pr-page">
      <a className="pr-skip" href="#aviso-contenido">Saltar al aviso</a>
      <header className="pr-header">
        <a className="pr-brand" href="/" aria-label="Rutitas, volver al inicio">
          <img src="/assets/rutitas-emblema.png" alt="" width="42" height="42" />
          <span>rutitas<span className="pr-brand-dot">.</span></span>
        </a>
        <a className="pr-back" href="/">Volver al inicio <span aria-hidden="true">↗</span></a>
      </header>

      <main id="aviso-contenido" tabIndex={-1}>
        <div className="pr-hero">
          <div className="pr-hero-inner">
            <p className="pr-eyebrow">PRIVACIDAD EN RUTITAS</p>
            <h1>Tu camino.<br /><span>Tu información.</span></h1>
            <p className="pr-lead">Queremos que sepas qué información utiliza Rutitas, para qué la necesita y cómo puedes ejercer tus derechos.</p>
            <div className="pr-notice" role="status">
              <span className="pr-notice-dot" aria-hidden="true" />
              <p><strong>Borrador no ratificado.</strong> La identidad y capacidad legal de la persona responsable, así como el domicilio legal que corresponda, están pendientes de validación. No se publica domicilio particular. También deben confirmarse los tratamientos efectivos, los proveedores y los plazos antes de usar este texto como aviso vigente.</p>
            </div>
            <p className="pr-version">Candidata para ratificación: 4 de diciembre de 2026 · Entrada en vigor: pendiente de aprobación</p>
          </div>
        </div>

        <section className="pr-summary" aria-label="Aspectos importantes de privacidad">
          <div><strong>Tu cuenta</strong><span>La Landing no permite crear cuentas; el uso público del Backend no está confirmado.</span></div>
          <div><strong>Tus recorridos</strong><span>La información de viajes pertenece a funcionalidades en desarrollo.</span></div>
          <div><strong>Tus decisiones</strong><span>Consulta la propuesta de contacto ARCO; el procedimiento aún debe aprobarse y habilitarse.</span></div>
        </section>

        <div className="pr-layout">
          <nav className="pr-toc" aria-label="Secciones del aviso de privacidad">
            <p className="pr-toc-title">EN ESTA PÁGINA</p>
            {topics.map(([id, label], i) => <a key={id} href={`#${id}`}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{label}</a>)}
          </nav>

          <div className="pr-content">
            <section id="responsable" aria-labelledby="h-responsable" className="pr-section">
              <span className="pr-section-num">01 / RESPONSABLE</span>
              <h2 id="h-responsable">Quién protege tus datos</h2>
              <p>Rutitas es un proyecto universitario de movilidad compartida. El <strong>Equipo de Rutitas</strong> coordina su operación.</p>
              <p>La identidad, capacidad y domicilio legal de quien resulte responsable están pendientes de confirmación. El <strong>Equipo de Rutitas</strong> es el contacto operativo del proyecto, no una determinación de quién es jurídicamente responsable. La comunidad universitaria piloto no se considera responsable por el solo hecho de participar.</p>
            </section>

            <section id="datos" aria-labelledby="h-datos" className="pr-section">
              <span className="pr-section-num">02 / DATOS PERSONALES</span>
              <h2 id="h-datos">Qué información tratamos</h2>
              <p>Esta página informa sobre la Landing actual. No ofrece registro, formularios ni carga de archivos. Si escribes voluntariamente al correo de contacto, el Equipo de Rutitas recibe los datos incluidos en tu mensaje para responder y dar seguimiento; procura no enviar contraseñas, códigos ni documentos personales innecesarios.</p>
              <p>Vercel, proveedor que aloja la Landing, indica en su aviso general que puede procesar datos técnicos como dirección IP, información derivada de ella, datos del navegador y telemetría. No se ha verificado qué registros específicos se generan para Rutitas ni su conservación efectiva. Google aloja el buzón oficial; sus datos y plazos concretos también deben confirmarse.</p>
              <p>Android se encuentra en modo DEMO: los perfiles y archivos de ejemplo observados se guardan localmente en el dispositivo. El informe técnico describe un Backend desplegado según infraestructura y siete endpoints; eso no demuestra por sí solo que esta Landing o la DEMO los usen, ni que se hayan recibido o almacenado datos personales de usuarios. Reservas y viajes multiusuario no están operativos.</p>
            </section>

            <section id="finalidades" aria-labelledby="h-finalidades" className="pr-section">
              <span className="pr-section-num">03 / FINALIDADES</span>
              <h2 id="h-finalidades">Para qué usamos tu información</h2>
              <p>En la Landing, el propósito es presentar el proyecto y responder los mensajes que las personas envíen voluntariamente al correo oficial. Search Console se utiliza para revisar cómo aparece el sitio en búsquedas; no es una etiqueta de seguimiento instalada en esta página.</p>
              <p>GA4 y Google Tag Manager están apagados en la Landing: actualmente no se envían eventos de Analytics. Si GA4 se habilita en el futuro, se usaría para analizar visitas e interacciones generales del sitio, solo después de que la persona acepte la analítica. Android DEMO se usa para pruebas locales. El uso del Backend con cuentas reales y cualquier finalidad adicional no están confirmados.</p>
              <p>La coordinación futura de rutas y viajes es un objetivo del proyecto, no un servicio disponible actualmente. Antes de habilitar nuevas funciones o tratamientos, se deberá confirmar y comunicar su finalidad y datos involucrados.</p>
            </section>

            <section id="permisos" aria-labelledby="h-permisos" className="pr-section">
              <span className="pr-section-num">04 / PERMISOS</span>
              <h2 id="h-permisos">Ubicación, cámara y documentos</h2>
              <p>La Landing no solicita ubicación ni acceso a la cámara. En Android DEMO, la aplicación puede mostrar permisos relacionados con funciones de prueba; las fotos y documentos de ejemplo observados se conservan en el dispositivo. No se ha confirmado que se transmitan al Backend.</p>
              <p>Estas funciones no se anuncian como disponibles al público. Su finalidad, permisos y tratamiento deberán explicarse antes de habilitarlas.</p>
            </section>

            <section id="compartir" aria-labelledby="h-compartir" className="pr-section">
              <span className="pr-section-num">05 / TERCEROS</span>
              <h2 id="h-compartir">Con quién podría compartirse</h2>
              <p>Actualmente se utilizan Vercel para alojar el sitio y Google para el buzón oficial y la administración de Search Console. Vercel publica que sus servicios pueden procesar IP, datos de solicitud/dispositivo, telemetría y otra información técnica. La consola de Rutitas no permitió confirmar los registros concretos, la finalidad configurada ni su retención.</p>
              <p>Los servicios del sitio pueden implicar procesamiento fuera de México según las condiciones de cada proveedor. No se ha confirmado qué categorías de datos de Rutitas se procesan en cada ubicación ni una transferencia concreta. La capacidad del responsable, los proveedores efectivos, los términos aplicables y las salvaguardas deben validarse antes de ratificar el aviso.</p>
              <p>La propiedad de GA4 existe, pero el flujo web revisado no estaba recogiendo datos y el ID real no está configurado en la Landing. Google Maps Platform, Azure/MongoDB Atlas para uso con personas usuarias y Google Play no se consideran tratamientos actuales comprobados para esta página.</p>
            </section>

            <section id="seguridad" aria-labelledby="h-seguridad" className="pr-section">
              <span className="pr-section-num">06 / PROTECCIÓN</span>
              <h2 id="h-seguridad">Almacenamiento y seguridad</h2>
              <p>La Landing se sirve mediante HTTPS. El proveedor informa de medidas y controles propios, pero no se ha verificado la configuración de registros, accesos o retención específica de Rutitas. No envíes información sensible por el sitio o por correo ordinario.</p>
              <p>La infraestructura reportó una API en Azure y una base en MongoDB Atlas. El estado de backups, la imagen desplegada y sus controles son evidencia técnica separada; no confirman qué datos se procesan efectivamente ni qué copias existen. Android DEMO guarda datos de ejemplo en el dispositivo.</p>
            </section>

            <section id="retencion" aria-labelledby="h-retencion" className="pr-section">
              <span className="pr-section-num">07 / CONTROL</span>
              <h2 id="h-retencion">Conservación y eliminación</h2>
              <p>El proyecto propone una conservación general de hasta <strong>2 meses</strong>, pero su aplicación por tipo de dato y el plazo real de correos, registros o respaldos aún no están confirmados. No se debe tratar esa propuesta como un plazo ya aplicado. Por separado, la propiedad de GA4 tiene configurada una retención de datos de usuario y eventos de dos meses; esto no modifica los plazos de otros proveedores ni significa que Analytics esté activo en la Landing.</p>
              <p>La eliminación remota de cuentas no está operativa. Un plazo de recuperación de <strong>7 días</strong> es una función futura que solo empezaría tras confirmación del Backend de una solicitud válida. Enviar un correo o pulsar un botón no inicia el plazo ni confirma la eliminación. Android DEMO solo permite borrar datos locales.</p>
              <a className="pr-inline-link" href="/eliminar-cuenta">Consultar el estado de eliminación de cuenta <span aria-hidden="true">↗</span></a>
            </section>

            <section id="derechos" aria-labelledby="h-derechos" className="pr-section">
              <span className="pr-section-num">08 / DERECHOS</span>
              <h2 id="h-derechos">Tus derechos sobre tus datos</h2>
              <p>La ley aplicable puede reconocer derechos de acceso, rectificación, cancelación y oposición (ARCO), además de revocación cuando corresponda. Puedes contactar al Equipo de Rutitas en <a href="mailto:rutitas.rutitas@gmail.com?subject=Solicitud%20de%20privacidad%20%E2%80%94%20Rutitas">rutitas.rutitas@gmail.com</a> para consultas; indicar el derecho que deseas ejercer puede ayudar a entender tu mensaje.</p>
              <p>El correo es hoy un contacto, pero el procedimiento formal para recibir, verificar y resolver solicitudes aún no está habilitado. Un mensaje no acredita identidad ni confirma que una solicitud esté completa. No envíes contraseñas, tokens ni documentos personales innecesarios.</p>
              <p><strong>Opciones para limitar el uso o divulgación:</strong> como la Landing no tiene formularios, puedes evitar enviar un correo o incluir solo la información necesaria para tu consulta. La analítica está apagada. El código consulta en este navegador una preferencia local de analítica guardada previamente; no la envía al servidor. Si una versión futura muestra el control de preferencias de analítica, podrás rechazar o cambiar esa opción allí; con la configuración actual, puedes borrar los datos locales del sitio desde tu navegador. El procedimiento formal para solicitudes ARCO aún no está habilitado.</p>
              <div className="pr-pending"><strong>Pendiente:</strong> confirmar la capacidad legal del responsable, aprobar el mecanismo de verificación y seguimiento y ratificar el procedimiento conforme a la legislación aplicable. La eliminación remota no se solicita ni se ejecuta mediante este correo.</div>
            </section>

            <section id="contacto" aria-labelledby="h-contacto" className="pr-section">
              <span className="pr-section-num">09 / CONTACTO</span>
              <h2 id="h-contacto">Contacto de privacidad</h2>
              <p>Contacto del proyecto: <a href="mailto:rutitas.rutitas@gmail.com">rutitas.rutitas@gmail.com</a>. El Equipo de Rutitas atenderá los mensajes; se propone asignar una persona responsable a cada solicitud. El correo puede contener los datos que decidas incluir y será procesado para responderte. La Landing no tiene formulario. Este contacto no verifica por sí solo tu identidad ni es un canal operativo de eliminación de cuentas.</p>
            </section>

            <section id="analitica" aria-labelledby="h-analitica" className="pr-section">
              <span className="pr-section-num">10 / SITIO WEB</span>
              <h2 id="h-analitica">Analítica y almacenamiento del navegador</h2>
              <p>GA4 no está activo en la Landing y Google Tag Manager permanece deshabilitado. El código consulta en <code>localStorage</code> si existe una preferencia anterior de analítica; la preferencia puede permanecer en este navegador hasta que se cambie o se borren los datos del sitio. La lectura no envía esa preferencia a Rutitas ni a Google.</p>
              <p>Si GA4 se habilita tras las aprobaciones correspondientes, solo se cargará después de una aceptación expresa. La medición prevista se limita a identificadores seudónimos y datos técnicos de visitas e interacciones generales, sin enviar parámetros de URL, fragmentos, referentes ni texto libre. La configuración candidata fija las cookies de Analytics a 60 días desde su creación, sin renovar automáticamente su expiración con actividad nueva. La propiedad conserva datos de usuario y eventos durante dos meses. Google Signals, publicidad, remarketing, datos proporcionados por usuarios, GTM y BigQuery permanecen desactivados.</p>
              <p>Estas condiciones describen la configuración aprobada para una activación futura; no indican que ya haya recopilación en producción. Sin el ID real configurado, no aparece el control de consentimiento y no se transmiten eventos. No uses esta descripción como aviso vigente hasta que se ratifique el texto y se autorice la activación.</p>
              <p>Search Console se utiliza para administrar la presencia del sitio en búsquedas; no equivale a un código de seguimiento instalado en la Landing. Los resultados vistos en la consola no significan que GA4 esté recopilando datos.</p>
            </section>

            <section id="cambios" aria-labelledby="h-cambios" className="pr-section">
              <span className="pr-section-num">11 / ACTUALIZACIONES</span>
              <h2 id="h-cambios">Cambios al aviso</h2>
              <p>La versión y fecha de vigencia se publicarán aquí cuando el aviso sea aprobado. El Equipo de Rutitas propone informar los cambios en esta misma página y, cuando corresponda, por los medios que el responsable determine conforme a la ley.</p>
              <div className="pr-pending"><strong>Pendiente:</strong> ratificar legalmente la identidad y el carácter del responsable; confirmar tratamientos, proveedores y plazos; aprobar el procedimiento ARCO y obtener revisión legal final. El Equipo de Rutitas aún no ha ratificado este texto como aviso definitivo.</div>
            </section>
          </div>
        </div>

        <section className="pr-bottom" aria-label="Enlaces de privacidad">
          <div><p className="pr-eyebrow">CUIDAMOS LA TRANSPARENCIA</p><h2>La confianza también se construye con información clara.</h2><p>Consulta el estado de los mecanismos de eliminación o regresa a la presentación del proyecto.</p></div>
          <div className="pr-bottom-actions"><a href="/eliminar-cuenta">Eliminación de cuenta</a><a href="/">Volver a Rutitas</a></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
