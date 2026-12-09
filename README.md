# Sitio Web Institucional — Dr. Jose Graneros

Sitio web oficial del **Dr. Jose Graneros** (Delegado Comunal · El Manantial · *Renace con futuro*), desarrollado en **Next.js (App Router)**, **TypeScript estricto** y **Tailwind CSS v4**, siguiendo las reglas de diseño de `REGLAS.md` (escala tipográfica áurea `× 1,618`, paleta de cuatro roles y espaciado en múltiplos de `4px`).

## Requisitos

* Node.js 20 o superior (probado con Node 22.18)
* npm 10 o superior

## Configuración de variables de entorno

Copiar el archivo de ejemplo y completar con los valores reales del entorno:

```bash
cp .env.example .env.local
```

Variables disponibles:

* `NEXT_PUBLIC_URL_SITIO`: dominio público del sitio web
* `NEXT_PUBLIC_API_URL`: URL base del backend para el envío del formulario vecinal
* `NEXT_PUBLIC_URL_VALIDACION_SORTEO`: URL de la pantalla interna de validación de cupones para organizadores logueados
* `NEXT_PUBLIC_WHATSAPP_NUMERO`: número de WhatsApp oficial en formato internacional sin signos (ej. `5493810000000`)
* `NEXT_PUBLIC_RED_INSTAGRAM`, `NEXT_PUBLIC_RED_FACEBOOK`, `NEXT_PUBLIC_RED_YOUTUBE`: enlaces a redes oficiales

## Comandos

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

## Estructura principal

* `src/app/page.tsx`: portada principal (Sección Principal, Quién Soy, Obras y Propuestas, Videos y Medios, Escuchamos tu Barrio y acceso al Sorteo)
* `src/app/sorteo/page.tsx`: página promocional dedicada del Gran Sorteo Navideño (destino público del código QR)
* `src/data/contenidoSitio.ts`: textos, obras, videos y rutas de fotografías centralizados para editar sin tocar componentes
* `src/components/`: componentes desacoplados por responsabilidad (`layout/`, `ui/`, `inicio/`, `sorteo/`)
* `public/images/`: logotipo oficial y recursos gráficos del sorteo

## Cómo cargar fotografías reales

1. Guardar las fotos optimizadas en `public/images/` (por ejemplo `retrato-portada.jpg`, `quien-soy.jpg`, `obra-calles.jpg`).
2. Reemplazar `rutaFoto: null` o `rutaFotoPrincipal: null` en `src/data/contenidoSitio.ts` por la ruta correspondiente (por ejemplo `'/images/retrato-portada.jpg'`).

## Repositorios relacionados

* Backend: `../Backend`
* Sistema de gestión (Frontend): `../Fontend`
* Identidad visual: `../Identidad`
* Talonarios del sorteo: `../Sorteo`
