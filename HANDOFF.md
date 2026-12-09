# HANDOFF.md — EN CHILENO Y QUÉ WA?

**Creador / Propietario:** Batpichon  
**Arquitectura acordada:** Opción A — React + TypeScript + Tailwind CSS v4 + Vite PWA (y Firebase Auth + Cloud Firestore en la Etapa 2).  
**Regla de continuidad:** Un solo proyecto, un solo código fuente compartido entre Gemini y ChatGPT mediante GitHub y este archivo `HANDOFF.md`.

---

## 1. Identidad Oficial Inalterable

- **Nombre oficial:** `EN CHILENO Y QUÉ WA?`
- **Subtítulo obligatorio:** `Diccionario de palabras, modismos y frases chilenas.`
- **Firma:** `by Batpichon` en diagonal en la esquina inferior derecha de la identidad visual.
- **Botón principal:** Verde con texto exacto `DENTRE PO, GANCHO`.
- **Dirección visual:** Cultura urbana chilena contemporánea, bandera chilena con transparencia media, utilizable los 365 días del año (sin estética folclórica ni de Fiestas Patrias).
- **Frase humorística literal («¿Y esta cuestión qué es?»):**
  > «el diccionario para las cuestiones que sirven para decir cuestiones que a veces en algunas reuniones nos toca defendernos ante cuestiones de idioma de los wueones»

---

## 2. Estado Actual — Etapa 1 (Completada)

### Qué funciona hoy
- **Portada oficial (`src/components/OfficialCover.tsx`):** Usa la pieza gráfica oficial aprobada por Batpichon (`/assets/aistudio/file_000000003644820ebcd39e6e7372ea69_dfc99801.png`) sin redibujar ni recortar, adaptada sin deformación a móvil y escritorio con el botón interactivo `DENTRE PO, GANCHO` superpuesto exactamente sobre el arte original.
- **Buscador y filtros (`src/components/DictionaryExplorer.tsx`):** Búsqueda instantánea (insensible a tildes) sobre término, variantes, definiciones, ejemplos, sinónimos y notas regionales; filtros por categoría (`Palabra`, `Modismo`, `Frase`) y región (`Transversal`, `Norte`, `Centro`, `Sur`); botón `Tirar una al azar`.
- **Fichas de palabras (`src/components/WordDetailModal.tsx`):** Modal/hoja móvil con definiciones numeradas, ejemplos cotidianos, nota regional, variantes y sinónimos clicables que navegan a la expresión relacionada.
- **Sección humorística (`src/components/HumorSection.tsx`):** Sección `¿Y esta cuestión qué es?` con la frase literal de Batpichon.
- **Lote inicial de palabras (`src/data/chileanWords.ts`):** 83 entradas documentadas (palabras, modismos y frases de Norte, Centro, Sur y Transversal) listas para migrar a Firestore en la Etapa 2.
- **PWA instalable (`vite.config.ts`, `public/`, `src/hooks/usePWAInstall.ts`, `src/components/PWAInstallButton.tsx`, `src/components/OfflineIndicator.tsx`):** Configurada con `vite-plugin-pwa`, manifiesto completo, íconos PNG 192/512/maskable/Apple, botón in-app de instalación y aviso de modo sin conexión.

### Estructura de archivos clave
```
/index.html
/metadata.json
/package.json
/tsconfig.json
/vite.config.ts
/HANDOFF.md
/public/
  icon.svg
  apple-touch-icon.png
  pwa-192x192.png
  pwa-512x512.png
  pwa-maskable-512x512.png
/src/
  App.tsx
  index.css
  main.tsx
  assets/images/chile_urban_flag_backdrop_1796793777395.jpg
  types/dictionary.ts
  data/chileanWords.ts
  hooks/usePWAInstall.ts
  components/
    OfficialCover.tsx
    DictionaryExplorer.tsx
    WordDetailModal.tsx
    HumorSection.tsx
    PWAInstallButton.tsx
    OfflineIndicator.tsx
```

---

## 3. Modelo de Datos Preparado para Etapa 2 (Firebase)

Interfaz actual en `src/types/dictionary.ts`:
- `id`, `term`, `variants`, `category` (`palabra | modismo | frase`), `grammar`, `region` (`Transversal | Norte | Centro | Sur`), `regionNote`, `definitions`, `examples`, `synonymsAndRelated`, `usageRegister`.

Colecciones planeadas para **Etapa 2**:
1. `words` — Diccionario público (lectura pública, escritura exclusiva de administradores).
2. `proposals` — Propuestas enviadas por usuarios autenticados (`status: 'pending' | 'approved' | 'rejected'`), sin autopublicación.
3. `users` — Perfiles y roles (`user` / `admin`) protegidos por `firestore.rules`.

---

## 4. Próximas Etapas Acordadas

- **Etapa 2:** Configurar Firebase (`Authentication` con Google + `Cloud Firestore` + `firestore.rules`), perfil de usuario, formulario de propuestas pendientes y semilla inicial en Firestore.
- **Etapa 3:** Panel privado de administración (revisión, edición, aprobación/rechazo y control de duplicados).
- **Etapa 4:** Carga ampliada de palabras chilenas verificando licencias y atribuciones (p. ej. Wikcionario CC BY-SA).
- **Etapa 5:** Empaquetado Android para Google Play (Capacitor/TWA), evaluación de AdMob y publicación.
