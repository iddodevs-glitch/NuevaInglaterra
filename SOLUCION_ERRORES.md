# Solución de Errores 500 y 400 en la Página Principal

## Problema
La consola del navegador muestra múltiples errores:
- **Error 500** al cargar fuentes (.otf, .woff2)
- **Error 500** al cargar archivos CSS y JavaScript
- **Error 400** al cargar imágenes

## Soluciones

### 1. Reiniciar el Servidor de Desarrollo

Los errores 500 generalmente indican un problema con el servidor de Next.js. **Reinicia el servidor:**

1. Detén el servidor actual (Ctrl+C en la terminal donde está corriendo)
2. Elimina la carpeta `.next` (si existe):
   ```bash
   rm -rf .next
   ```
3. Reinicia el servidor:
   ```bash
   npm run dev
   ```

### 2. Verificar Variables de Entorno

Asegúrate de que el archivo `.env.local` existe y tiene las variables correctas:

```env
NEXT_PUBLIC_SUPABASE_URL=https://yyigglheqgqzdtfzcdai.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl5aWdnbGhlcWdxemR0ZnpjZGFpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc1NjcxMzMsImV4cCI6MjA4MzE0MzEzM30.CvvS7my9u3QKxgDKAu5w_WGLaAfx_LYkHM6g0YdOUVo
```

### 3. Verificar Archivos de Fuentes

Asegúrate de que las fuentes estén en la carpeta correcta:
- `/public/fonts/RoobertTRIAL-Regular-BF67243fd53fdf2.otf`
- `/public/fonts/RoobertTRIAL-Medium-BF67243fd53e059.otf`
- `/public/fonts/RoobertTRIAL-SemiBold-BF67243fd54213d.otf`
- `/public/fonts/RoobertTRIAL-Bold-BF67243fd540abb.otf`

### 4. Limpiar Caché del Navegador

1. Abre las herramientas de desarrollador (F12)
2. Haz clic derecho en el botón de recargar
3. Selecciona "Vaciar caché y volver a cargar de forma forzada"
   - O presiona Ctrl+Shift+R (Windows) / Cmd+Shift+R (Mac)

### 5. Verificar que el Servidor Está Corriendo

Asegúrate de que el servidor de desarrollo esté corriendo en el puerto 3002:
- Ve a `http://localhost:3002`
- Deberías ver la página cargando

Si el servidor no está corriendo, ejecuta:
```bash
npm run dev
```

## Si el Problema Persiste

Si después de estos pasos el problema persiste:

1. **Verifica los logs del servidor** en la terminal donde está corriendo `npm run dev`
2. **Comparte los mensajes de error** que aparecen en la terminal
3. **Verifica que todos los archivos están presentes** (fuentes, imágenes, etc.)

