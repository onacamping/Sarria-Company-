import { useEffect } from "react";
import { Link } from "wouter";
import logo from "@/assets/logo-sarria-transparent.png";

const PRIVACIDAD = `Política de privacidad y tratamiento de datos personales
Última actualización: 16 de diciembre de 2026
Responsable: Sarria Company SAS, NIT 900680775, con domicilio en Bogotá, Colombia. Correo para temas de datos personales: sarriacompany@gmail.com. Teléfono: 317 840 0187.
1. Qué datos recogemos
• Por nuestro sitio web y nuestros canales de contacto (formulario, WhatsApp, correo, llamada): nombre, empresa, cargo, teléfono, correo y lo que nos cuentes sobre tu propiedad o tu necesidad.
• Por nuestras redes sociales (Instagram, TikTok, YouTube, LinkedIn y Facebook): lo que cada red nos muestra públicamente cuando nos comentas o nos escribes.
2. Para qué los usamos
• Responder tu solicitud y preparar cotizaciones o visitas.
• Prestar y coordinar nuestros servicios de jardinería y mantenimiento de zonas verdes.
• Enviarte información sobre nuestros servicios, solo si nos lo autorizas. Puedes pedir que paremos en cualquier momento.
No vendemos ni alquilamos tus datos.
3. Herramienta de publicación en redes ("Sarria Publicador")
Sarria usa una herramienta propia para publicar su contenido en sus propias cuentas de Instagram, TikTok y YouTube, mediante las conexiones oficiales de cada red (Meta, TikTok y Google).
• La herramienta solo accede a las cuentas de Sarria Company, con permiso dado por Sarria.
• Solo publica videos e imágenes de Sarria y lee datos básicos de esas cuentas (nombre de la cuenta y estado de las publicaciones).
• Con Google, la herramienta usa: YouTube (subir los videos de Sarria y leer los datos de su canal), Google Drive (leer los videos aprobados de Sarria y moverlos entre sus carpetas) y Hojas de cálculo de Google (llevar el registro de publicaciones). Con TikTok, usa solo el nombre básico de la cuenta de Sarria y el envío de borradores a esa cuenta. Con Instagram, usa solo la cuenta de Sarria para publicar y leer el estado de sus publicaciones.
• No recoge datos de otras personas ni de los usuarios de esas redes.
• Las llaves de acceso se guardan de forma privada y no se comparten con terceros.
• El uso de datos obtenidos de las APIs de Google cumple la Política de Datos de Usuario de los Servicios de API de Google, incluidos sus requisitos de uso limitado.
• Para retirar el acceso: en cada red, en su configuración de "apps conectadas", o escribiendo a sarriacompany@gmail.com.
4. Con quién los compartimos
Solo con los proveedores que necesitamos para operar (por ejemplo, correo, almacenamiento en la nube y las propias redes sociales), y con autoridades cuando la ley lo exija.
5. Cuánto tiempo los guardamos
Mientras exista la relación comercial o la solicitud, y después solo el tiempo que exija la ley.
6. Tus derechos
Puedes conocer, actualizar, corregir y pedir que borremos tus datos, o retirar tu autorización, escribiendo a sarriacompany@gmail.com. Respondemos dentro de los plazos de la Ley 1581 de 2012. También puedes acudir a la Superintendencia de Industria y Comercio.
7. Cambios
Si cambiamos esta política, publicaremos la nueva versión en esta misma página con su fecha.`;

const TERMINOS = `Términos de servicio
Última actualización: 16 de diciembre de 2026
Estos términos rigen el uso del sitio web www.sarriacompany.com y de las herramientas digitales de Sarria Company SAS, NIT 900680775 ("Sarria").
1. Uso del sitio
El sitio informa sobre los servicios de jardinería y mantenimiento de zonas verdes de Sarria y permite contactarnos. La información es general: las condiciones de cada servicio quedan en la cotización o el contrato que se firme con cada cliente.
2. Herramienta de publicación ("Sarria Publicador")
Sarria usa una herramienta propia, de uso interno, para publicar su propio contenido en sus cuentas oficiales de Instagram, TikTok y YouTube a través de las conexiones oficiales de cada red. No se ofrece a terceros ni actúa sobre cuentas de otras personas. Su uso respeta los términos de cada plataforma.
3. Contenido
Los textos, fotos, videos y marcas del sitio y de las redes de Sarria son de Sarria o se usan con permiso. No se pueden copiar para fines comerciales sin autorización escrita.
4. Responsabilidad
Sarria procura que la información del sitio esté al día, pero no garantiza que esté libre de errores. No responde por sitios de terceros enlazados desde aquí.
5. Datos personales
El tratamiento de datos se rige por nuestra Política de privacidad, publicada en este mismo sitio (página «Privacidad»).
6. Ley aplicable
Estos términos se rigen por las leyes de Colombia.
7. Contacto
sarriacompany@gmail.com · 317 840 0187 · Bogotá, Colombia.`;

function LegalPage({ text }: { text: string }) {
  const [title, ...lines] = text.split(/\r?\n/);

  useEffect(() => {
    window.scrollTo(0, 0);
    const previous = document.title;
    document.title = title + " | Sarria Company";
    return () => { document.title = previous; };
  }, [title]);

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-primary py-5">
        <div className="max-w-3xl mx-auto px-4 flex items-center justify-between gap-4">
          <Link href="/"><img src={logo} alt="Sarria Company" className="h-10 w-auto brightness-0 invert" /></Link>
          <Link href="/" className="text-white text-sm underline">Volver al inicio</Link>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 py-12 text-gray-700 leading-relaxed">
        <h1 className="text-3xl font-bold text-primary mb-4">{title}</h1>
        {lines.map((line, i) => {
          if (/^\d+\. /.test(line)) return <h2 key={i} className="text-xl font-bold text-primary mt-8 mb-3">{line}</h2>;
          if (line.startsWith("• ")) return <p key={i} className="pl-6 -indent-3 mb-2">{line}</p>;
          return <p key={i} className="mb-3">{line}</p>;
        })}
      </main>
    </div>
  );
}

export const Privacidad = () => <LegalPage text={PRIVACIDAD} />;
export const Terminos = () => <LegalPage text={TERMINOS} />;
