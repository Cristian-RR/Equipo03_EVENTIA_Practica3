# Organización del Equipo, Metodología y Arquitectura — EVENTIA (Práctica 3)

**Institución:** Benemérita Universidad Autónoma de Puebla (BUAP)  
**Unidad Académica:** Facultad de Ciencias de la Computación (FCC)  
**Asignatura:** Ingeniería de Software I  
**Equipo:** Equipo 03  

---

## 1. Integrantes y Asignación de Roles

| Integrante | Usuario GitHub | Rol en la Iteración | Entregables y Módulos Asignados |
| :--- | :--- | :--- | :--- |
| **Cristian Romero** | `Cristian-RR` | Líder Técnico / Arquitecto Frontend | Configuración del entorno React + Vite, estructura del repositorio, tablero Kanban, flujo GitHub Flow, `README.md` y documentación técnica. |
| **Mariel Gutiérrez** | *(Completar usuario)* | Analista de Requisitos / Diseño UI | Trazabilidad funcional con SRS v1.0, revisión de textos y validación de vistas `Cartelera.jsx`, `Detalle.jsx` y datos en `events.js`. |
| **Maricruz Méndez** | *(Completar usuario)* | Desarrolladora Frontend / QA | Validación de flujos en `Login.jsx`, `MisEventos.jsx` y `Dashboard.jsx`, pruebas funcionales y captura de evidencias. |

---

## 2. Proceso de Desarrollo Seleccionado: RUP (Rational Unified Process)

Para esta iteración se adoptó el modelo **RUP** combinado con construcción incremental de prototipos debido a las características del proyecto:
* **Enfoque dirigido por casos de uso y arquitectura:** Permite mantener trazabilidad directa entre los requisitos especificados en el **SRS v1.0**, los componentes lógicos del **DAS v1.0** y las 5 pantallas implementadas en el prototipo.
* **Desarrollo iterativo e incremental:** Facilita validar tempranamente la interfaz de usuario (fases de Elaboración y Construcción) antes de acoplar la persistencia completa en backend.
* **Control de cambios y gestión de configuración:** Se implementa mediante ramas de trabajo aisladas (`docs/`, `feature/`), revisión por pares mediante *Pull Requests* y seguimiento de tareas en *GitHub Projects*.

---

## 3. Estilo Arquitectónico: Monolito Modular + Frontend SPA

De acuerdo con el **DAS/SDD v1.0**, el sistema **EVENTIA** sigue una arquitectura de **Monolito Modular** con separación clara de responsabilidades:
* **Capa de Presentación (Frontend SPA):** Implementada en **React 18 + Vite**, desacoplada en:
  * `src/pages/`: Vistas principales correspondientes a los flujos críticos (`Login`, `Cartelera`, `Detalle`, `MisEventos`, `Dashboard`).
  * `src/components/`: Componentes reutilizables de interfaz (`Header`, `Cover`, `EventCard`).
  * `src/data/`: Capa de datos estructurados (`events.js`) que simula las respuestas del módulo de gestión de eventos.
* **Ventaja para el proyecto:** Reduce la complejidad operativa de despliegue frente a microservicios, mantiene cohesión por dominio funcional (Autenticación, Eventos, Inscripciones, Administración) y permite escalar cada módulo de forma ordenada en iteraciones posteriores.

---

## 4. Trazabilidad de Artefactos en esta Carpeta
* `SRS_EVENTIA_v1.0.pdf` — Especificación de Requisitos de Software (Práctica 1).
* `DAS_EVENTIA_v1.0.pdf` — Documento de Arquitectura y Diseño de Software (Práctica 2).
* `evidencias/` — Capturas de ejecución local del prototipo y evidencia de colaboración en Git.