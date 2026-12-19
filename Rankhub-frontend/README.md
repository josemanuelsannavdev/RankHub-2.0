# React + Vite

## Variables de entorno

Copia `.env.example` como `.env` antes de iniciar el frontend. Las variables `VITE_*`
configuran las URLs del gateway, WebSockets, Cloudinary y recursos de Google utilizados
por la interfaz. Vite las incorpora en el bundle, así que no deben contener secretos.
En despliegues, configura estas mismas variables en el entorno de compilación.

## Colores y temas

Los colores de la interfaz se centralizan como variables CSS en `src/styles/index.css`.
Los componentes que usan utilidades Tailwind las resuelven mediante `tailwind.config.js`;
los graficos y otros valores calculados en JavaScript usan `src/utils/themeColors.js`.
Las variables RGB permiten reutilizar un mismo color con distintos niveles de opacidad.

El aspecto oscuro se define en `:root` y la paleta clara en `:root[data-theme="light"]`.
El selector de tema del header actualiza el atributo `data-theme` y la clase `dark` de
`document.documentElement`; la preferencia se guarda en `localStorage` con la clave
`rankhub-theme`.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
