# belentani_Omega_immersive_portal

> **Domain:** Marca Personal | **Stack:** Vanilla JS + WebGL2 + Three.js + GSAP (offline-first) | **Status:** Production-ready

## Descripción
belentani_Omega_immersive_portal — Proyecto del ecosistema BELENTANI (Marca Personal).

## Stack Tecnológico
- **Core:** Vanilla JS + WebGL2 + Three.js + GSAP (offline-first)
- **Package Manager:** pip
- **Container:** N/A
- **Deploy:** Docker/Manual

## Inicio Rápido

```bash
# Clonar
git clone <repo-url>
cd belentani_Omega_immersive_portal

# Instalar dependencias
# Sin dependencias (vanilla)

# Desarrollo
python -m http.server 8000

# Build producción
# Static - no build needed

# Tests
# Tests no configurados
```

## Variables de Entorno
| Variable | Descripción | Requerida |
|----------|-------------|-----------|
| `NODE_ENV` | Entorno (development/production) | No |
| `PORT` | Puerto del servidor | No |

> **Seguridad:** Nunca commitear `.env` ni secrets. Usar variables de entorno de Windows:
> ```powershell
> [System.Environment]::SetEnvironmentVariable("NOMBRE", "valor", "User")
> ```

## Estructura del Proyecto
```
belentani_Omega_immersive_portal/
├── js/
├── css/
├── 
├── 
├── 
├── .gitignore
├── hygiene.yml
├── DESIGN.md
├── README.md
└── package.json / pom.xml / requirements.txt
```

## Calidad y Estándares
- ✅ **Hygiene:** `hygiene.yml` + `.cursor/rules/hygiene.mdc` aplicados
- ✅ **Design Tokens:** `DESIGN.md` con paleta, tipografía, spacing del dominio
- ✅ **Git:** Inicializado con commit inicial
- ✅ **Security:** gitleaks escaneado, sin secrets en working tree
- ✅ **Build:** Verificado (`exit 0`)
- ✅ **Offline-first:** Sin CDN externos (según hygiene.yml)

## Scripts Disponibles
```json
{
  "dev": "npm run dev / mvn spring-boot:run / python -m http.server 8000",
  "build": "npm run build / mvn package",
  "test": "npm test / mvn test",
  "lint": "npm run lint",
  "typecheck": "npm run typecheck / tsc"
}
```

## Despliegue

### Vercel (si aplica)
```bash
vercel --prod
```
Configurado en `vercel.json` con headers de seguridad (CSP, HSTS, etc.)

### Docker (si aplica)
```bash
docker compose up -d --build
```
Healthcheck en puerto 8000.

## Métricas de Rendimiento (Objetivos)
- **LCP:** ≤ 2500 ms
- **INP:** ≤ 200 ms
- **CLS:** ≤ 0.1
- **Mobile & Low-power:** ✅

## Accesibilidad (WCAG 2.2 AA)
- Contraste ≥ 4.5:1
- Foco visible 2px solid accent
- Navegación por teclado completa
- ARIA labels en componentes custom

## Licencia
MIT — Pedro Marcos Santos Belentani (BELENTANI)

## Enlaces
- **Dominio:** https://belentani.es
- **Portfolio:** https://belentani-portfolio.vercel.app
- **GitHub:** https://github.com/belentani7


## 🌌 Módulo Integrado BELENTANI MAX+ (Tutor IA, Voz Humana y Terminal Win)
- **Tutor IA Adaptativo**: Asistencia pedagógica y técnica integrada.
- **Voz Humana de Artista**: Síntesis de voz con perfil Belentani (andrógino sutil, close-mic, -14 LUFS).
- **Terminal Windows 11 Simulada**: Interfaz de comandos interactiva integrada.
