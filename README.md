# Portafolio de Mateo López Muñoz

Desarrollador Full Stack e Ingeniero DevSecOps. Construyo software que automatiza, escala y genera valor.

![Banner del portafolio](./public/banner.png)

---

## 🚀 Sobre este proyecto

Este es mi portafolio personal desarrollado con [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com) y desplegado en [Vercel](https://vercel.com). Es un sitio estático, rápido y optimizado para SEO que reúne mi experiencia laboral, proyectos destacados, información de contacto y datos estructurados para motores de búsqueda.

### ✨ Características

- **Sitio estático** generado con Astro (output `static`)
- **Diseño responsivo** con Tailwind CSS
- **SEO completo**: metatags Open Graph, Twitter Cards, canonical URL, JSON-LD (`Person`, `WebSite`, `WebPage`), `robots.txt` y `sitemap.xml`
- **Despliegue en Vercel** mediante el adaptador oficial `@astrojs/vercel`
- **Gestor de paquetes: Bun** (`bun install`, `bun run build`)
- **Todas las secciones en una sola página**: Experiencia, Proyectos, Acerca de mí y Contacto

---

## 🛠️ Tecnologías

| Categoría | Tecnologías |
|---|---|
| Framework | [Astro](https://astro.build) |
| Estilos | [Tailwind CSS](https://tailwindcss.com) |
| Lenguaje | TypeScript |
| Adaptador Vercel | [@astrojs/vercel](https://www.astrojs.org/integrations/vercel/) |
| Sitemap | [@astrojs/sitemap](https://www.astrojs.org/integrations/sitemap/) |
| Gestor de paquetes | [Bun](https://bun.sh) |
| Despliegue | [Vercel](https://vercel.com) |

---

## 📂 Estructura del proyecto

```
porfolio/
├── public/
│   ├── banner.png          # Imagen de cabecera (usada en este README)
│   ├── Mateo.webp          # Imagen para Open Graph / Twitter Cards
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── ProfileSidebar.astro   # Barra lateral con redes y navegación
│   │   └── SectionHeading.astro   # Encabezados de sección numerados
│   ├── icons/
│   │   ├── ArrowUpRight.astro
│   │   ├── Github.astro
│   │   ├── Linkedin.astro
│   │   └── MapPin.astro
│   ├── layouts/
│   │   └── Layout.astro           # Layout principal con metas SEO y JSON-LD
│   ├── pages/
│   │   └── index.astro            # Página única (portafolio completo)
│   ├── sections/
│   │   ├── AboutSection.astro     # Acerca de mí
│   │   ├── ContactSection.astro   # Formulario de contacto / email
│   │   ├── ExperienceSection.astro # Experiencia laboral
│   │   ├── FooterSection.astro    # Pie de página
│   │   └── ProjectsSection.astro  # Proyectos destacados
│   ├── styles/
│   │   └── global.css
│   └── env.d.ts
├── astro.config.mjs               # Configuración de Astro (adapter, sitemap, site)
├── vercel.json                    # Configuración de despliegue en Vercel
├── bun.lock                       # Lockfile de Bun
├── package.json
├── tsconfig.json
└── README.md
```

---

## 📜 Scripts disponibles

```bash
# Servidor de desarrollo con recarga en caliente
bun run dev

# Build de producción (astro check + astro build)
bun run build

# Previsualizar el build de producción
bun run preview

# CLI de Astro
bun run astro
```

---

## 🏃‍♂️ Puesta en marcha local

Requisitos: [Node.js](https://nodejs.org) `>=22.12.0` y [Bun](https://bun.sh).

```bash
# Clonar el repositorio
git clone https://github.com/Mat0wa3/porfolio.git
cd porfolio

# Instalar dependencias con Bun
bun install

# Ejecutar en modo desarrollo
bun run dev
```

El sitio estará disponible en `http://localhost:4321` (puerto por defecto de Astro).

---

## 🏗️ Build y despliegue en Vercel

Este proyecto está configurado para desplegarse en **Vercel**.

### Configuración ya incluida

- `vercel.json` define `buildCommand`, `installCommand`, `outputDirectory` y `framework`.
- `astro.config.mjs` usa el adaptador `@astrojs/vercel` y genera `sitemap-index.xml`.
- `package.json` declara `bun` como gestor de paquetes.

### Pasos en Vercel

1. Importa este repositorio en [Vercel](https://vercel.com).
2. Agrega el dominio **mateolopezmunoz.com** en *Settings → Domains* y configura los registros DNS que te indique Vercel.
3. Agrega la variable de entorno:

   | Variable | Valor |
   |---|---|
   | `PUBLIC_SITE_URL` | `https://mateolopezmunoz.com` |

   Esta variable se usa para la URL canónica, el sitemap y las metas Open Graph.
4. Haz deploy. Vercel ejecutará `bun install` y `bun run build` automáticamente.

---

## 🔍 SEO

El sitio está optimizado para aparecer en los primeros resultados de búsqueda:

- **Canonical URL**: `https://mateolopezmunoz.com`
- **Open Graph y Twitter Cards**: título, descripción y imagen (`Mateo.webp`) para compartir en redes sociales.
- **JSON-LD**: datos estructurados de tipo `Person`, `WebSite` y `WebPage`.
- **Sitemap**: generado automáticamente en `sitemap-index.xml`.
- **Robots**: `public/robots.txt` permite el rastreo y apunta al sitemap.

---

## 💼 Experiencia y proyectos

### Experiencia laboral

| Empresa | Rol | Periodo | Tecnologías destacadas |
|---|---|---|---|
| Ceiba Software S.A.S. | Ingeniero DevSecOps | Ene – Jul 2026 | DevSecOps, AI Automation, n8n, CI/CD, Azure DevOps |
| Frutal Creciente | Desarrollador FullStack | Jun – Dic 2025 | Firebase, Mercado Pago, VueJS, Express |
| RPG Construlivianas S.A.S. | Desarrollador FullStack | 2024 – 2025 | HTML, CSS, JavaScript, CI/CD |
| Nails-top | Desarrollador FullStack | 2023 – 2024 | AstroJS, TailwindCSS, JavaScript, Vercel |

### Proyectos destacados

- **Frutal Creciente** — Landing, ecommerce y panel administrativo con pasarela de pagos (Mercado Pago).
- **RPG Construlivianas S.A.S.** — Portal web corporativo para empresa de construcción colombiana.
- **Prime Saber** — Gestor de estudiantes y exámenes escolares para simulacros de pruebas Saber.
- **React Fit Tracker** — App web de gestión de rutinas de ejercicio con métricas mensuales.

---

## 📬 Contacto

- **Email**: [mmateo1804@gmail.com](mailto:mmateo1804@gmail.com)
- **GitHub**: [@Mat0wa3](https://github.com/Mat0wa3)
- **LinkedIn**: [Mateo López Dev](https://linkedin.com/in/mateo-lopez-dev)
- **Ubicación**: Remoto · Medellín, Colombia

---

## 📄 Licencia

Este proyecto es de uso personal y no tiene una licencia abierta asignada.

---

Hecho con ❤️, **AstroJS** y **Tailwind CSS** por Mateo López Muñoz.
