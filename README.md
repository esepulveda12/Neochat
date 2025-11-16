# NeoChat - Modern AI Chat Interface 🚀

## 🎬 Demo

```
┌─────────────────────────────────────────┐
│  ✨ NeoChat          [Reiniciar] 🔄    │
│  ● Conectado                            │
├─────────────────────────────────────────┤
│                                         │
│  AI: ¡Hola! Soy GPT-5 Mini...          │
│                                         │
│              Tú: Hola, ¿cómo estás? 👋 │
│                                         │
│  AI: ¡Estoy funcionando perfectamente! │
│                                         │
├─────────────────────────────────────────┤
│ [Escribe tu mensaje aquí...]      [📤] │
└─────────────────────────────────────────┘
```

## 🚀 Instalación

### Prerrequisitos

- Node.js (v14 o superior)
- npm o yarn

### Clonar el Repositorio

```bash
git clone https://github.com/tuusuario/neochat.git
cd neochat
```

### Instalar Dependencias

```bash
npm install
```

### Iniciar el Frontend

```bash
npm start
```

La aplicación se abrirá automáticamente en `http://localhost:3000` 🎉

## 📁 Estructura del Proyecto

```
neochat/
├── public/
│   └── index.html              # HTML principal
├── src/
│   ├── components/
│   │   └── ModernAIChat.js     # Componente principal del chat
│   ├── App.js                  # Componente raíz
│   ├── index.js                # Punto de entrada
│   └── index.css               # Estilos globales + Tailwind
├── package.json                # Dependencias
├── tailwind.config.js          # Configuración de Tailwind
├── postcss.config.js           # Configuración de PostCSS
└── README.md                   # Este archivo
```

## 🎯 Uso de la Interfaz

### Interacción con el Chat

1. Escribe tu mensaje en el campo de texto inferior
2. Presiona **Enter** o haz clic en el botón **📤** para enviar
3. Los mensajes aparecen en burbujas estilizadas:
   - **Mensajes del usuario**: Gradiente cyan-purple-pink alineados a la derecha
   - **Mensajes de IA**: Fondo oscuro con borde cyan alineados a la izquierda

### Atajos de Teclado

- `Enter` - Enviar mensaje
- `Shift + Enter` - Nueva línea en el mensaje actual
- Click en **Reiniciar** - Limpiar toda la conversación

### Funciones de la Interfaz

- **Header animado**: Logo con efecto pulse y estado de conexión
- **Área de mensajes**: Scroll automático al último mensaje
- **Indicador de escritura**: Animación de 3 puntos mientras se espera respuesta
- **Botón de reinicio**: Limpia todos los mensajes y el historial
- **Campo de texto**: Auto-resize hasta 120px de altura

## 🛠️ Tecnologías

| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **React** | 18.2.0 | Framework principal para la UI |
| **Tailwind CSS** | 3.3.0 | Framework de estilos utility-first |
| **Lucide React** | 0.263.1 | Librería de iconos modernos |
| **PostCSS** | 8.4.24 | Procesador de CSS |
| **Autoprefixer** | 10.4.14 | Compatibilidad cross-browser |

## 🎨 Personalización

### Cambiar Colores del Gradiente

Edita los gradientes en `src/components/ModernAIChat.js`:


Hecho con ❤️ y ☕ usando React + Tailwind CSS

⭐ **¡No olvides dar una estrella si te gustó el proyecto!** ⭐


