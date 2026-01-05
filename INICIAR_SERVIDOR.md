# 🚀 Cómo Iniciar el Servidor

## Paso 1: Abre una Terminal

Abre Terminal.app (macOS) o tu terminal favorita.

## Paso 2: Ve a la carpeta del proyecto

```bash
cd /Applications/XAMPP/xamppfiles/htdocs/NuevaInglaterra
```

## Paso 3: Verifica que node_modules existe

```bash
ls node_modules
```

Si NO existe la carpeta `node_modules`, ejecuta primero:
```bash
npm install
```

## Paso 4: Verifica que .env.local existe

```bash
ls -la .env.local
```

Si NO existe, créalo con este contenido:
```env
NEXT_PUBLIC_SUPABASE_URL=https://yyigglheqgqzdtfzcdai.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl5aWdnbGhlcWdxemR0ZnpjZGFpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc1NjcxMzMsImV4cCI6MjA4MzE0MzEzM30.CvvS7my9u3QKxgDKAu5w_WGLaAfx_LYkHM6g0YdOUVo
```

## Paso 5: Inicia el servidor

```bash
npm run dev
```

Deberías ver algo como:
```
▲ Next.js 14.0.4
- Local:        http://localhost:3002

✓ Ready in 2.3s
```

## Paso 6: Abre tu navegador

Ve a: **http://localhost:3002**

---

## ⚠️ IMPORTANTE: Ejecuta el SQL en Supabase PRIMERO

Antes de que la aplicación funcione, DEBES ejecutar el SQL de migración:

1. Ve a: https://app.supabase.com/project/yyigglheqgqzdtfzcdai/sql/new
2. Abre el archivo: `supabase/migrations/001_initial_schema.sql`
3. Copia TODO el contenido
4. Pégalo en el SQL Editor de Supabase
5. Haz clic en "Run" (o presiona Ctrl+Enter)
6. Deberías ver: "Success. No rows returned"

---

## ❌ Si ves errores:

### Error: "Cannot find module"
```bash
npm install
```

### Error: "Port 3002 is already in use"
El servidor usará automáticamente otro puerto (3003, 3004, etc.). Revisa el mensaje en la terminal.

### Error de conexión a Supabase
- Verifica que `.env.local` existe y tiene las credenciales correctas
- Asegúrate de haber ejecutado el SQL de migración

---

**¡Deja la terminal abierta mientras usas la aplicación!** Si cierras la terminal, el servidor se detendrá.

