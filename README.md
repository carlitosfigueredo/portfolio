# Portfolio — Carlos Figueredo

DevOps / Platform Engineer — Asuncion, Paraguay

Sitio estatico con HTML/CSS vanilla. Desplegado en GitHub Pages.

## Estructura

```
portfolio/
├── index.html              # Home: CV + habilidades + experiencia
├── blog/
│   ├── index.html          # Listado de articulos
│   └── posts/
│       └── aws-backup-organizacion.html
├── assets/
│   ├── css/main.css
│   ├── js/main.js
│   └── img/
└── docs/                   # CV en PDF (agregar manualmente)
```

## Desarrollo local

```bash
# Python 3
python3 -m http.server 3000

# Node
npx serve .
```

Abrir http://localhost:3000
