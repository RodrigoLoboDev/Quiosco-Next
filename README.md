<!-- Banner -->
![Banner](public/banner.png)

# 👋 ¡Hola gracias por visitar mi Proyecto!

## 🚀 Proyecto: Quiosco Next

Esta es mi APP de **Quiosco Next**, una aplicación web diseñada para gestionar pedidos en un quiosco de manera ágil y eficiente. Con esta aplicación, los clientes pueden elegir su comida, realizar un pedido y seguir el estado hasta que esté listo para ser retirado.

## 🛠️ Tecnologías Utilizadas

- **Next.js (App Router)**: Framework de React moderno para construir aplicaciones web rápidas y escalables.
- **TypeScript**: Superset de JavaScript que añade tipado estático.
- **Zod**: Librería de validación de esquemas.
- **Zustand**: Manejo de estado global simple y eficiente.
- **SWR**: React Hooks para manejo de datos con caché, revalidación y actualizaciones en tiempo real.
- **Tailwind CSS**: Framework de utilidades CSS para estilizar la aplicación.
- **Prisma**: ORM para trabajar con la base de datos de manera sencilla y tipada.
- **PostgreSQL**: Base de datos relacional para almacenar la información de pedidos y productos.
- **Next-Cloudinary**: Manejo de imágenes y optimización desde la nube.
- **React-Toastify**: Notificaciones rápidas y elegantes para mejorar la experiencia del usuario.

## 🎥 Demostración

Puedes ver una demostración en video de cómo funciona la aplicación en [este enlace de YouTube](https://www.youtube.com).

## 🎥 Prueba la Aplicación

Puedes probar la aplicación en vivo visitando [este enlace en Vercel](https://quiosco-next-swart.vercel.app/order/cafe).

## 📝 Funcionalidades Principales

- **Elegir comida del quiosco**: Los clientes seleccionan productos disponibles y definen la cantidad.
- **Resumen del pedido**: Se muestra un detalle con productos, cantidades, total y nombre de la persona que realiza el pedido.
- **Enviar pedido a cocina**: El pedido pasa automáticamente a la pantalla de cocina para su preparación.
- **Órdenes listas**: Cuando la cocina finaliza, el pedido se muestra en otra pantalla de “Órdenes Listas”.
- **Últimas 5 órdenes listas**: Se visualizan únicamente las 5 órdenes más recientes, ordenadas por fecha y hora (la más actual aparece primero).

## 📂 Estructura del Proyecto

```bash
src/
├── app/              # Rutas y páginas con el App Router de Next.js
├── components/       # Componentes reutilizables
├── lib/              # Configuración de Prisma y utilidades
├── schemas/          # Validación de datos con Zod
├── services/         # Conexión a la base de datos y lógica del negocio
├── store/            # Manejo de estado global con Zustand
├── types/            # Definiciones de tipos con TypeScript
└── utils/            # Funciones auxiliares

## 🚀 Cómo Empezar
1. Clona el repositorio:

```bash
git clone https://github.com/RodrigoLoboDev/Quiosco-Next
```
2. Instala las dependencias:

```bash
npm install
```

3. Inicia el servidor de desarrollo:

```bash
npm run dev
```

## 📸 Capturas de Pantalla


## 🤝 Contribuciones
Las contribuciones son bienvenidas. Si tienes ideas para mejorar el proyecto, no dudes en abrir un issue o hacer un pull request.

## 📧 Contacto
- Email: rolobo2812@gmail.com
- LinkedIn: [Jesús Luis Rodrigo Lobo](https://www.linkedin.com/in/jes%C3%BAs-luis-rodrigo-lobo-6594a81b4/)
- GitHub: [RodrigoLoboDev](https://github.com/RodrigoLoboDev)

#### ⭐️ Si te gusta lo que hago, no dudes en seguirme y contribuir a mis proyectos. ⭐️