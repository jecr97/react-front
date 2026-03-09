# Pokémon Fusion App

**Repositorio:** `react-front` (front-end) + `backend` (CodeIgniter API)

## Descripción
Aplicación web de fusión de Pokémon con interfaz moderna (glassmorphism, Material UI) y backend en CodeIgniter 4 que consume la API pública de PokeAPI.

El usuario puede navegar, buscar, filtrar, marcar favoritos y unir hasta tres Pokémon en uno nuevo. El estado se guarda en `localStorage` para persistencia.

---

## Checklist de auditoría 📝
1. **Reto y alcance** – Fusionar Pokémon usando datos reales; paginación, filtros por tipo/generación/nombre, animaciones, persistencia local.
2. **Arquitectura & dependencias** – React 19 + Material‑UI 7 + lucide‑react icons + CodeIgniter 4 backend. Front y API separados.
3. **Modelo de datos** – Pokémons normalizados (`id,name,image,types,stats,...`). Fused pokémon guardado en localStorage. Backend sólo actúa como proxy hacia PokeAPI.
4. **Estado & navegación** – Estado central en `App.js` con hooks, datos paginados, efectos para filtros. No hay routing (single‑page). Lazy‑loading no aplica.
5. **Decisiones técnicas** –
   * Normalización de datos en servicio para simplificar componentes.
   * Uso de `fetch` con caché en memoria para reducir llamadas repetidas.
   * Cacheo solo en sesión; no se persiste en servidor.
   * Fusión algorítmica del nombre usando segmentos hasta la primera vocal.
6. **Escalabilidad** – Cada módulo está desacoplado; la API puede migrar a Node/PHP más avanzado sin tocar el front. Paginación permite manejar listados grandes.
7. **Seguridad & validaciones** – CORS configurado en backend. No hay inputs de usuario al servidor más allá de búsqueda por nombre/tipo/generación. No se usan secretos en frontend.
8. **Rendimiento** – Paginación 10 por página; caché simple; animaciones CSS con `prefers-reduced-motion`; llamadas agrupadas en promesas.
9. **Accesibilidad** – Elementos focusables, etiquetas aria implícitas por MUI, contraste alto en temas oscuros.
10. **Uso de IA** – Desglosado abajo.
11. **Limitaciones & siguientes pasos** – Ver apartado final.

---

## Instalación y ejecución
1. **Clonar repo**
   ```bash
   git clone <url> proyecto
   cd proyecto
   ```
2. **Backend**
   ```bash
   cd backend
   composer install
   # configurar App/config/App.php y .env según entorno
   ```
3. **Frontend**
   ```bash
   cd ../react-front
   npm install
   npm start       # localhost:3000
   npm run build   # genera build/ para subir a servidor
   ```
4. **Despliegue**
   - Copiar `react-front/build/*` a `public_html/` y `backend/` a `public_html/backend`.
   - `.htaccess` ya incluido para SPA y CI4.
   - Ajustar `POKEAPI_BASE` en `src/services/pokemonApi.js` al dominio.

---

## Arquitectura / Estructura
- `src/components` – componentes UI: `PokemonCard`, `PokemonDetail`, `Filters`, `FusionScreen`.
- `src/services/pokemonApi.js` – lógica de consumo PokeAPI (o backend) con normalización y helpers de fusión.
- `src/App.js` – estado global, paginación, filtros, almacenamiento local.

Backend: API REST pequeño (`PokemonController.php`) que expone endpoints `/api/pokemon/...` y traduce llamadas a PokeAPI con CORS.

---

## Uso de IA 🤖
- **Apoyo**: Generación de prompts para componentes React, lógica de fusión, estructuras CSS y README.
- **Acepté/Otra**: Acepté sugerencias de animaciones y filtros; reescribí algoritmos de fusión para ajustarlos al proyecto.
- **Riesgos**: Inyección en prompts, data bias; mitigados limitando IA a sugerencias de UI/UX y validando manualmente todo código generado.
- **Resumen de prompts**: Pedí al modelo componentes React con MUI, estilos glassmorphism, fusión de strings y paginación. Me concentré en preguntas específicas en lugar de logs completos.
- **Lecciones**: IA acelera boilerplate; conviene mantener revisión humana; futuras mejoras podrían usar IA para tests o generación de promociones.

---

## Modelo de datos
- **Pokémon**: `{ id, name, image, types[], stats[{name,value}], abilities[], height, weight, generation }`.
- **Fused**: misma estructura + `isFused`, `originalPokemons`.
- **Índices**: no aplica, datos sólo en memoria/local.
- **Reglas**: No hay base de datos; seguridad en backend básico solo permite GET.

---

## Decisiones técnicas clave
- aprovechar **`fetch` + Map cache** para reducir latencias y llamadas repetidas.
- diseño modular para poder sustituir API pública por propia sin cambios UI.
- restricción de selección a 3 pokémon para simplificar la interfaz.

---

## Escalabilidad y mantenimiento
- Front desacoplado: despliegue estático en CDN.
- Backend simple, ampliable a microservicio Node o serverless.
- Estado global en React permite migrar a Redux/Durandal si crece.

---

## Seguridad y validaciones
- CORS permisivo (`*`) en desarrollo, cambiar a dominio en producción.
- inputs sanitizados (solo texto en URL).
- no se usan tokens/secretos en frontend.

---

## Rendimiento
- Paginación estándar, sin virtual scroll (10 items). Se puede añadir fácilmente.
- caché en memoria, eliminable al recargar.
- solicitudes paralelas agrupadas con `Promise.all`.

---

## Accesibilidad
- Uso de MUI que proporciona roles y tabindex.
- Contraste de texto alto, focus visible.
- Animaciones respetan `prefers-reduced-motion`.

---

## Limitaciones & siguientes pasos
- No hay soporte offline ni autenticación.
- Fusión aleatoria, no basada en sprites.
- Próximos pasos: agregar favoritos sincronizados en servidor, vista de historial de fusiones, paginación infinita, tests E2E.

---

## Licencia
MIT (ajustar según conveniencia).
