# Grupo Proteger - Frontend

![Vue.js](https://img.shields.io/badge/vue-%2335495e.svg?style=for-the-badge&logo=vuedotjs&logoColor=%234FC08D)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/bootstrap-%238511FA.svg?style=for-the-badge&logo=bootstrap&logoColor=white)

Frontend oficial para la plataforma de gestión de **Grupo Proteger**. Permite la administración integral de clientes, afiliados y sus respectivas credenciales, proporcionando una interfaz moderna, rápida y segura.

## 🚀 Tecnologías

Este proyecto está construido bajo los estándares de una arquitectura Frontend moderna y escalable:

*   **Framework:** [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`)
*   **Build Tool:** [Vite](https://vitejs.dev/) - Entorno de desarrollo ultrarrápido.
*   **Lenguaje:** TypeScript - Tipado estricto para mayor mantenibilidad y reducción de errores.
*   **Enrutamiento:** Vue Router (Modo Hash History) con Route Guards para protección de rutas privadas.
*   **Estilos y UI:** Bootstrap 5 y Bootstrap Icons.
*   **Notificaciones:** Vue-Toasted para feedback del sistema.
*   **Code Quality:** ESLint y Prettier configurados.

## 📁 Arquitectura y Estructura de Módulos

El proyecto organiza sus funcionalidades en módulos dentro del directorio `src/modules` y componentes reutilizables en `src/components`:

*   **`/components`**: Componentes UI reutilizables (Diseño *Azure Clarity*).
    *   `AffiliatesTable.vue`: Tabla robusta de afiliados con slots para paginación y filtros.
    *   `ClientInfoCard.vue`: Tarjeta de detalles de Razón Social (NIT, ARL, etc.).
    *   `CredentialsTable.vue`: Tarjeta tabular para gestionar credenciales.
*   **`/modules/pages/principal`**: Vistas principales de listado y acceso.
    *   `Home` (Login público)
    *   `Search_client` (Panel por Cliente, integra los componentes UI)
    *   `Search_affiliate` (Panel por Afiliado, integra los componentes UI)
*   **`/modules/pages/form`**: Vistas enfocadas en la creación y edición de entidades.
    *   `Create_client` / `Edit_client`
    *   `Create_affiliate` / `Edit_affiliate`
    *   `Create_credential` / `Edit_credential`

### 🔒 Autenticación

El sistema implementa protección de rutas nativa mediante Vue Router. Al momento de iniciar sesión, se almacena un `token` en `localStorage`. Si un usuario intenta acceder a las rutas protegidas de clientes o afiliados sin un token válido, es redirigido automáticamente a la página de Home.

---

## 🛠️ Instalación y Configuración Local

Sigue estos pasos para levantar el entorno de desarrollo local:

### Requisitos Previos
*   [Node.js](https://nodejs.org/en/) (v18 o superior recomendado)
*   NPM o Yarn

### Paso a paso

1. **Clonar el repositorio y acceder a la carpeta:**
   ```bash
   git clone <url-del-repositorio>
   cd grupo-proteger-font
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Ejecutar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   *La aplicación estará disponible localmente, usualmente en `http://localhost:5173/`.*

---

## 📦 Scripts Disponibles

En el directorio raíz, puedes ejecutar:

*   **`npm run dev`**: Inicia el servidor de desarrollo Vite con Hot-Module Replacement (HMR).
*   **`npm run build`**: Realiza una verificación de tipos (`vue-tsc`) y luego compila el proyecto para producción en la carpeta `dist`.
*   **`npm run preview`**: Levanta un servidor local estático para previsualizar la compilación de producción generada por el comando `build`.
*   **`npm run type-check`**: Valida los tipos de TypeScript sin emitir archivos compilados.
*   **`npm run lint`**: Analiza el código fuente con ESLint en busca de problemas y los corrige automáticamente si es posible (`--fix`).
*   **`npm run format`**: Aplica las reglas de formato de Prettier a todo el código fuente en `src/`.

---

## 💡 Prácticas de Desarrollo (Vue God Mode)

Este proyecto está adherido a buenas prácticas de frontend:
- Uso estricto de **TypeScript** sin recurrir a tipos `any`.
- Separación de responsabilidades: La lógica compleja debe externalizarse en **composables**.
- Componentes altamente reactivos usando `ref` y `shallowRef`.
- Validaciones consistentes antes de envíos de formularios.
