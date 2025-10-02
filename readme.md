# HTML

Un proyecto HTML moderno que utiliza Tailwind CSS para crear aplicaciones web adaptables con una configuración mínima.

## 🚀 Características

- **HTML5** - Estructura HTML moderna con las mejores prácticas
- **Tailwind CSS** - Framework CSS orientado a la utilidad para un desarrollo rápido de UI
- **Componentes personalizados** - Clases de componentes prediseñadas para botones y contenedores
- **Scripts NPM** - Comandos fáciles de usar para desarrollo y compilación
- **Diseño responsivo** - Enfoque móvil para todos los tamaños de pantalla

## 📋 Requisitos previos

- Node.js (v12.x o superior)
- npm o yarn

## 🛠️ Instalación

1. Instalar dependencias:
```bash
npm install
# o
yarn install
```

2. Iniciar el servidor de desarrollo:
```bash
npm run dev
# o
yarn dev
```

## 📁 Estructura del proyecto

```
html_app/
├── css/
│ ├── tailwind.css # Archivo fuente de Tailwind con utilidades personalizadas
│ └── main.css # CSS compilado (generado)
├── pages/ # Páginas HTML
├── index.html # Punto de entrada principal
├── package.json # Dependencias y scripts del proyecto
└── tailwind.config.js # Configuración de Tailwind CSS
```

## 🎨 Estilo

Este proyecto utiliza Tailwind CSS para el estilo. Las clases de utilidad personalizadas incluyen:

## 🧩 Personalización

Para personalizar la configuración de Tailwind, edite el archivo `tailwind.config.js`:

## 📦 Compilar para producción

Compilar el CSS para producción:

```bash
npm run build:css
# o
yarn build:css
```

## 📱 Diseño adaptable

La aplicación está desarrollada con diseño adaptable utilizando los puntos de interrupción CSS de Tailwind:

- `sm`: 640 px y superior
- `md`: 768 px y superior
- `lg`: 1024 px y superior
- `xl`: 1280 px y superior
- `2xl`: 1536 px y superior

## 🙏 Agradecimientos
