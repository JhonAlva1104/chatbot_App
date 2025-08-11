# Chatbot de Clima y Ropa 🌤️👕

Una aplicación de chatbot moderna desarrollada con React + Vite que se conecta a una API de recomendaciones de ropa basadas en el clima y permite conversaciones naturales con Gemini AI.

## Características ✨

### 🌡️ Modo Clima
- Consulta información meteorológica de cualquier ciudad
- Recibe recomendaciones de ropa personalizadas según el clima
- Integración con Gemini AI para respuestas inteligentes sobre el clima
- Muestra temperatura, condición climática, humedad y velocidad del viento

### 💬 Modo Chat Natural
- Conversación libre con Gemini AI
- Sin restricciones de tema
- Respuestas naturales e informativas

### 🎨 Interfaz Moderna
- Diseño responsivo y atractivo
- Animaciones suaves
- Modo oscuro con gradientes
- Iconos intuitivos
- Experiencia de usuario optimizada

## Tecnologías Utilizadas 🛠️

- **React 18** - Biblioteca de interfaz de usuario
- **Vite** - Herramienta de construcción rápida
- **Axios** - Cliente HTTP para peticiones a la API
- **Lucide React** - Iconos modernos
- **CSS3** - Estilos personalizados con gradientes y animaciones

## Instalación y Uso 🚀

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn
- API de clima funcionando en `http://127.0.0.1:8080`

### Pasos de instalación

1. **Clonar o navegar al directorio del proyecto**
   ```bash
   cd chatbot-app
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   - La aplicación estará disponible en `http://localhost:5173/`

## Cómo Usar la Aplicación 📱

### Modo Clima 🌤️
1. Selecciona el botón "Clima" en la parte superior
2. Ingresa una ubicación (ej: "Bogotá, Colombia")
3. Escribe tu pregunta sobre el clima o ropa
4. Presiona Enter o el botón de enviar
5. Recibe información del clima y recomendaciones de ropa

### Modo Chat Natural 💬
1. Selecciona el botón "Chat Natural" en la parte superior
2. Escribe cualquier pregunta o mensaje
3. Presiona Enter o el botón de enviar
4. Disfruta de una conversación natural con Gemini AI

## Estructura del Proyecto 📁

```
chatbot-app/
├── src/
│   ├── App.jsx          # Componente principal del chatbot
│   ├── App.css          # Estilos de la aplicación
│   ├── main.jsx         # Punto de entrada de React
│   └── index.css        # Estilos globales
├── public/              # Archivos estáticos
├── package.json         # Dependencias y scripts
└── README.md           # Este archivo
```

## API Endpoints Utilizados 🔌

- **POST** `/chat/` - Consultas de clima y recomendaciones de ropa
- **POST** `/chat/natural` - Conversación natural con Gemini AI

## Características de la Interfaz 🎨

- **Responsive Design**: Se adapta a dispositivos móviles y desktop
- **Gradientes Modernos**: Colores atractivos y profesionales
- **Animaciones Suaves**: Transiciones fluidas entre estados
- **Scroll Automático**: Los mensajes nuevos aparecen automáticamente
- **Estados de Carga**: Indicadores visuales durante las peticiones
- **Avatares Distintivos**: Iconos diferentes para usuario y bot
- **Timestamps**: Hora de cada mensaje

## Personalización 🛠️

### Cambiar la URL de la API
Modifica la constante `API_BASE_URL` en `src/App.jsx`:
```javascript
const API_BASE_URL = 'tu-nueva-url-api';
```

### Personalizar Estilos
Edita `src/App.css` para cambiar:
- Colores del tema
- Tamaños de fuente
- Espaciado
- Animaciones

## Scripts Disponibles 📜

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Vista previa de la construcción de producción
- `npm run lint` - Ejecuta el linter de código

## Solución de Problemas 🔧

### La aplicación no se conecta a la API
- Verifica que la API esté funcionando en `http://127.0.0.1:8080`
- Revisa la consola del navegador para errores de CORS
- Asegúrate de que la API tenga CORS habilitado

### Errores de instalación
- Elimina `node_modules` y `package-lock.json`
- Ejecuta `npm install` nuevamente
- Verifica la versión de Node.js

## Contribución 🤝

Si deseas contribuir al proyecto:
1. Fork el repositorio
2. Crea una rama para tu feature
3. Realiza tus cambios
4. Envía un pull request

## Licencia 📄

Este proyecto está bajo la Licencia MIT.

---

¡Disfruta usando el chatbot de clima y ropa! 🎉
