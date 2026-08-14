# MundoWeb — Landing “Próximamente”

Landing corporativa estática para MundoWeb, desarrollada con HTML5, CSS3, JavaScript vanilla, GSAP y ScrollTrigger. No requiere instalación, compilación ni dependencias locales.

## Estructura

```text
index.html
assets/css/style.css
assets/js/app.js
assets/img/logo-mundoweb.png
assets/img/technology-panorama.webp
```

El logo oficial se almacena localmente en `assets/img/logo-mundoweb.png`. GSAP y ScrollTrigger se cargan desde jsDelivr y cuentan con una copia local de respaldo para evitar que una caída del CDN desactive las animaciones.

## Ejecutar localmente

Puedes abrir `index.html` directamente en el navegador. Para una prueba más fiel, levanta cualquier servidor HTTP estático desde la raíz del proyecto.

## Contacto

Los datos se centralizan en `assets/js/app.js` dentro de `CONFIG`:

```javascript
const CONFIG = {
  whatsapp: "+593987165267",
  email: "info@mundoweb.com.ec"
};
```

El número de WhatsApp incluye el código de país. Los enlaces y el mensaje inicial se construyen automáticamente.

## SEO

La landing incluye metadatos para buscadores y redes sociales, URL canónica, datos estructurados de organización, enfoque local para Cuenca, `robots.txt` y `sitemap.xml`.

Después del despliegue:

1. Verifica `https://mundoweb.com.ec/` en Google Search Console.
2. Envía `https://mundoweb.com.ec/sitemap.xml`.
3. Solicita la indexación de la página principal desde Inspección de URLs.
4. Mantén actualizado el perfil de Google Business Profile con el mismo teléfono, correo y ubicación.

## Facturación Electrónica

Todos los botones del producto apuntan deliberadamente a:

```text
http://electronicos.mundoweb.com.ec
```

No cambiar a HTTPS mientras ese servicio no disponga de certificado SSL.

## Despliegue en cPanel

1. Sube o actualiza el repositorio desde **Git Version Control**.
2. Selecciona **Update from Remote**.
3. Ejecuta **Deploy HEAD Commit**.

El archivo `.cpanel.yml` copia el sitio a `/home/mundoweb/public_html/`. No se requiere `npm install` ni un proceso de build.
