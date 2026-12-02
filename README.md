# TP2 - Integrador: Tienda Simple (Instrumentos Musicales)

Aplicación full-stack contenerizada para el catálogo de **Tienda Simple Instrumentos Musicales**, compuesta por un frontend en React + Vite y un backend en Node.js + Express desplegados en la nube con integración continua mediante GitHub Actions.

## Enlaces del proyecto

* **Repositorio GitHub:** https://github.com/tropeanicolas/TP2_Tienda_Simple
* **Frontend (Vercel):** https://tp-2-tienda-simple.vercel.app
* **Backend API (Render):** https://tp2-tienda-simple.onrender.com
* **Endpoint de productos:** https://tp2-tienda-simple.onrender.com/api/productos
* **Tablero Kanban:** https://github.com/users/tropeanicolas/projects/2

## Arquitectura y despliegue

* **Frontend (`tienda-simple`):** Desarrollado con React y Vite. Desplegado en Vercel con la variable de entorno `VITE_API_URL` apuntando al servicio de Render.
* **Backend (`backend`):** API REST construida con Node.js y Express, habilitando CORS para el dominio del frontend y contenerizada mediante `backend/Dockerfile` para su despliegue en Render.
* **CI/CD:** Automatización de compilación y verificaciones en GitHub Actions sobre el repositorio `tropeanicolas/TP2_Tienda_Simple`.

## Ejecución local

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd tienda-simple
npm install
npm run dev
```