# Landing Page Veterinaria Arami

Landing profesional creada con Next.js App Router, TypeScript y Tailwind CSS para Veterinaria Arami, clínica veterinaria ubicada en Bella Unión, Uruguay.

## Como ejecutar

```bash
npm install
npm run dev
```

Luego abre `http://localhost:3000`.

## Archivo principal de personalizacion

Toda la informacion editable sigue centralizada en:

```text
src/data/siteConfig.ts
```

Desde ese archivo puedes modificar:

- Nombre, slogan, descripcion y logo de la veterinaria.
- Titulo, descripcion y palabras clave SEO.
- Colores principales de la marca.
- Items de navegacion.
- Textos del hero y botones.
- Beneficios, servicios, galeria, testimonios y preguntas frecuentes.
- Direccion, telefono, email, WhatsApp, horarios y mapa.
- Redes sociales.

## Imágenes

La landing usa rutas locales preparadas para las fotos reales:

- `public/images/fachada-arami.svg`
- `public/images/recepcion-arami.svg`

Cuando tengas las fotos finales, reemplaza esos archivos por:

- `public/images/fachada-arami.jpg`
- `public/images/recepcion-arami.jpg`

Y actualiza las rutas correspondientes en `src/data/siteConfig.ts`.

## Colores

Los colores se editan en `siteConfig.theme`:

```ts
theme: {
  primary: "#246B5B",
  secondary: "#F5B84B",
  accent: "#E95D4F",
  ink: "#1F2933",
  muted: "#64748B",
  surface: "#FFF8EF"
}
```

Los componentes consumen estos valores como variables CSS, por lo que no hace falta cambiar clases Tailwind para adaptar la identidad visual.

## Componentes incluidos

- `Navbar`
- `Hero`
- `SectionTitle`
- `ServiceCard`
- `BenefitCard`
- `GalleryGrid`
- `TestimonialCard`
- `FAQItem`
- `ContactSection`
- `Footer`
- `WhatsAppButton`

## Datos pendientes antes de publicar

1. Reemplazar el telefono y WhatsApp de ejemplo por los reales.
2. Reemplazar el email de ejemplo o quitarlo si no se va a usar.
3. Agregar la direccion exacta cuando este confirmada.
4. Reemplazar los placeholders visuales por fotos reales de fachada y recepción.
5. Revisar horarios definitivos.
6. Ejecutar `npm run build` antes de publicar.

## Nota de contenido

Veterinaria Arami no trabaja con afiliaciones, planes de socios ni membresias. Esa informacion esta aclarada en las preguntas frecuentes para evitar consultas equivocadas.
