# Nueva Inglaterra - Plataforma de Educación Online

MVP de una plataforma de educación online escalable construida con Next.js, Supabase y Vercel.

## Stack Tecnológico

- **Next.js 14** (App Router) con TypeScript
- **Supabase** (PostgreSQL + Auth + RLS)
- **Tailwind CSS** para estilos
- **Vercel** para despliegue

## Características

- ✅ Landing pública con lista de cursos
- ✅ Autenticación con magic links
- ✅ Dashboard de usuario con progreso
- ✅ Reproductor de videos (YouTube, Vimeo, Mux, Cloudflare Stream)
- ✅ Panel de administración (CRUD de cursos, módulos y lecciones)
- ✅ Row Level Security (RLS) en Supabase
- ✅ Seguridad basada en roles (admin/student)

## Estructura del Proyecto

```
app/
  (public)/          # Páginas públicas
    courses/         # Lista y detalle de cursos
  (auth)/            # Autenticación
    login/
    signup/
    auth/callback/   # Callback de Supabase Auth
  (dashboard)/       # Área protegida de usuario
    dashboard/
      courses/       # Cursos inscritos
        [slug]/
          lessons/   # Reproductor de lecciones
  (admin)/           # Panel de administración
    admin/
      courses/       # CRUD de cursos, módulos y lecciones
components/          # Componentes reutilizables
lib/
  supabase/          # Clientes de Supabase
  auth.ts            # Utilidades de autenticación
supabase/
  migrations/        # SQL de migraciones
  seed.sql           # Datos de ejemplo
```

## Instalación y Configuración

### 1. Prerrequisitos

- Node.js 18+ y npm
- Cuenta de Supabase
- Cuenta de Vercel (para deploy)

### 2. Crear Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) y crea un nuevo proyecto
2. Anota tu `SUPABASE_URL` y `SUPABASE_ANON_KEY` desde Settings > API

### 3. Configurar Base de Datos

1. En el dashboard de Supabase, ve a SQL Editor
2. Copia el contenido de `supabase/migrations/001_initial_schema.sql`
3. Ejecuta el SQL completo
4. (Opcional) Ejecuta `supabase/seed.sql` para datos de ejemplo

### 4. Configurar Variables de Entorno

1. Copia `.env.example` a `.env.local`:
```bash
cp .env.example .env.local
```

2. Edita `.env.local` y agrega tus credenciales:
```
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

### 5. Instalar Dependencias

```bash
npm install
```

### 6. Ejecutar en Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### 7. Crear Usuario Admin

Para crear un usuario administrador:

1. Regístrate normalmente desde `/signup`
2. En Supabase, ve a Authentication > Users
3. Encuentra tu usuario y copia su ID (UUID)
4. En SQL Editor, ejecuta:

```sql
UPDATE profiles 
SET role = 'admin' 
WHERE id = 'tu-user-id-aqui';
```

### 8. Configurar Auth en Supabase

1. En Supabase Dashboard, ve a Authentication > URL Configuration
2. Agrega estas URLs a "Site URL":
   - `http://localhost:3000` (desarrollo)
   - `https://tu-dominio.vercel.app` (producción)
3. Agrega estas URLs a "Redirect URLs":
   - `http://localhost:3000/auth/callback`
   - `https://tu-dominio.vercel.app/auth/callback`

## Despliegue en Vercel

### 1. Preparar Repositorio

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin tu-repositorio-git
git push -u origin main
```

### 2. Conectar con Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Importa tu repositorio
3. Agrega las variables de entorno:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Haz clic en "Deploy"

### 3. Actualizar URLs en Supabase

Después del deploy, actualiza las URLs de autenticación en Supabase con tu dominio de Vercel.

## Uso

### Para Estudiantes

1. Regístrate en `/signup`
2. Explora cursos en `/courses`
3. Inscríbete en un curso
4. Accede desde `/dashboard`
5. Completa lecciones y marca el progreso

### Para Administradores

1. Inicia sesión con una cuenta admin
2. Accede a `/admin`
3. Crea cursos en `/admin/courses`
4. Agrega módulos y lecciones
5. Publica cursos para que sean visibles

## Seguridad (RLS)

El proyecto implementa Row Level Security en Supabase:

- **Cursos**: Solo admins pueden crear/editar. Todos pueden ver cursos publicados.
- **Módulos/Lessons**: Solo admins pueden modificar. Usuarios solo ven si están inscritos.
- **Enrollments**: Usuarios solo pueden ver/modificar sus propias inscripciones.
- **Progress**: Usuarios solo pueden ver/modificar su propio progreso.

## Video URLs Soportadas

El reproductor soporta múltiples proveedores:

- **YouTube**: `https://www.youtube.com/embed/VIDEO_ID`
- **Vimeo**: `https://player.vimeo.com/video/VIDEO_ID`
- **Mux**: URLs de Mux Stream
- **Cloudflare Stream**: URLs de Cloudflare Stream
- **MP4 directo**: URLs directas a archivos .mp4, .webm, .ogg

## Desarrollo Futuro

- [ ] Sistema de pagos
- [ ] Certificados
- [ ] Comentarios y discusiones
- [ ] Notificaciones
- [ ] Analytics avanzado
- [ ] Soporte multi-idioma
- [ ] App móvil

## Licencia

MIT

