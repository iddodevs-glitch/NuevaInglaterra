# Guía Paso a Paso - Configuración de Supabase

## Paso 1: Crear Cuenta y Proyecto en Supabase

1. **Ve a https://supabase.com**
   - Haz clic en "Start your project" o "Sign In" si ya tienes cuenta
   - Si no tienes cuenta, regístrate con GitHub, Google, o email

2. **Crear Nuevo Proyecto**
   - Una vez dentro del dashboard, haz clic en "New Project"
   - O si es tu primer proyecto, verás un botón "New Project"

3. **Configurar el Proyecto**
   - **Organization**: Selecciona o crea una organización (puedes usar la predeterminada)
   - **Name**: Ponle un nombre, por ejemplo: "nueva-inglaterra" o "curso-platform"
   - **Database Password**: Crea una contraseña segura para la base de datos
     - ⚠️ **IMPORTANTE**: Guarda esta contraseña, la necesitarás para conexiones directas
   - **Region**: Selecciona la región más cercana a tus usuarios (ej: "East US", "West Europe")
   - **Pricing Plan**: Selecciona "Free" para empezar (suficiente para desarrollo)

4. **Crear el Proyecto**
   - Haz clic en "Create new project"
   - Espera 2-3 minutos mientras Supabase configura tu proyecto

---

## Paso 2: Obtener las Credenciales (API Keys)

Una vez que tu proyecto esté listo:

1. **Ve a Settings (Configuración)**
   - En el menú lateral izquierdo, haz clic en el ícono de ⚙️ "Settings"
   - O haz clic en "Project Settings" en el dashboard

2. **Ve a API**
   - En el menú de Settings, haz clic en "API"

3. **Copia las credenciales**
   - **Project URL**: Copia la URL (algo como: `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon public key**: Copia la clave "anon public" (una cadena larga que empieza con `eyJ...`)
   
   ⚠️ **IMPORTANTE**: Estas son las credenciales que usarás en tu archivo `.env.local`

---

## Paso 3: Configurar la Base de Datos (SQL Migration)

1. **Abre el SQL Editor**
   - En el menú lateral izquierdo, haz clic en el ícono de "SQL Editor"
   - O ve directamente a: https://app.supabase.com/project/[tu-proyecto]/sql/new

2. **Crear Nueva Query**
   - Haz clic en "New query" si aparece, o simplemente usa el editor que aparece

3. **Copiar el SQL de Migración**
   - Abre el archivo `supabase/migrations/001_initial_schema.sql` de este proyecto
   - Copia TODO el contenido del archivo (desde CREATE EXTENSION hasta el final)

4. **Pegar y Ejecutar**
   - Pega el SQL completo en el editor de Supabase
   - Haz clic en el botón "Run" (o presiona Ctrl+Enter / Cmd+Enter)
   - Espera unos segundos mientras se ejecuta

5. **Verificar que Funcionó**
   - Deberías ver un mensaje de éxito: "Success. No rows returned"
   - En el menú lateral, ve a "Table Editor" y verifica que aparezcan estas tablas:
     - `profiles`
     - `courses`
     - `modules`
     - `lessons`
     - `enrollments`
     - `lesson_progress`

---

## Paso 4: (Opcional) Insertar Datos de Ejemplo

Si quieres datos de prueba para empezar:

1. **Abre el SQL Editor nuevamente**
2. **Abre el archivo `supabase/seed.sql`**
3. **Copia y pega el contenido en el editor**
4. **Ejecuta el SQL**
   - Esto creará un curso de ejemplo con módulos y lecciones

---

## Paso 5: Configurar Autenticación (URLs de Redirección)

1. **Ve a Settings > Authentication**
   - En el menú lateral, Settings > Authentication

2. **Configurar Site URL**
   - En la sección "URL Configuration"
   - **Site URL**: 
     - Para desarrollo local: `http://localhost:3000`
     - Para producción: tu dominio de Vercel (ej: `https://tu-app.vercel.app`)

3. **Configurar Redirect URLs**
   - En "Redirect URLs", haz clic en "Add URL"
   - Agrega estas URLs (una por una):
     - `http://localhost:3000/auth/callback`
     - `https://tu-dominio.vercel.app/auth/callback` (cuando despliegues)
   - Haz clic en "Save"

4. **Configurar Email Templates (Opcional)**
   - Puedes personalizar los emails de confirmación si quieres
   - Por ahora, con la configuración predeterminada funciona

---

## Paso 6: Crear tu Primer Usuario Admin

Después de registrarte en tu aplicación:

1. **Regístrate en tu App Local**
   - Ve a `http://localhost:3000/signup`
   - Regístrate con tu email

2. **Verificar Email (si está habilitado)**
   - Revisa tu email y haz clic en el link de confirmación
   - O en desarrollo, puedes deshabilitar la confirmación de email en Supabase:
     - Settings > Authentication > Email Auth
     - Desactiva "Confirm email" (solo para desarrollo)

3. **Obtener tu User ID**
   - En Supabase, ve a "Authentication" > "Users"
   - Encuentra tu usuario (el email con el que te registraste)
   - Copia el "UUID" (User ID) - es un código largo tipo: `12345678-1234-1234-1234-123456789abc`

4. **Hacerte Admin**
   - Ve al "SQL Editor" nuevamente
   - Ejecuta este SQL (reemplaza `TU_USER_ID_AQUI` con el UUID que copiaste):
   
   ```sql
   UPDATE profiles 
   SET role = 'admin' 
   WHERE id = 'TU_USER_ID_AQUI';
   ```

5. **Verificar**
   - Ve a "Table Editor" > "profiles"
   - Busca tu usuario y verifica que el campo "role" diga "admin"

---

## Paso 7: Configurar Variables de Entorno en tu Proyecto Local

1. **Crear archivo `.env.local`**
   - En la raíz de tu proyecto, crea un archivo llamado `.env.local`
   - (Si ya existe, ábrelo)

2. **Agregar las credenciales**
   - Pega esto y reemplaza con tus valores reales:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-aqui
   ```

3. **Guardar el archivo**
   - Asegúrate de que el archivo se llame exactamente `.env.local`
   - No cometas el archivo `.env.local` al repositorio (ya está en `.gitignore`)

---

## Paso 8: Probar la Conexión

1. **Instalar dependencias** (si no lo has hecho):
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo**:
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador**:
   - Ve a `http://localhost:3000`
   - Deberías ver la página de inicio

4. **Probar registro**:
   - Ve a `/signup`
   - Regístrate con un email
   - Revisa tu email para el link de confirmación (o verifica en Supabase si está deshabilitado)

---

## Resumen de URLs y Credenciales

Guarda esta información en un lugar seguro:

- **Project URL**: `https://xxxxxxxxxxxxx.supabase.co`
- **anon public key**: `eyJ...` (clave larga)
- **Database Password**: (la que creaste al inicio)
- **Region**: (la región que seleccionaste)

---

## Troubleshooting (Solución de Problemas)

### Error: "relation does not exist"
- **Solución**: Asegúrate de haber ejecutado el SQL de migración completamente
- Verifica en Table Editor que todas las tablas existan

### Error: "Invalid API key"
- **Solución**: Verifica que copiaste correctamente la "anon public" key
- Asegúrate de que el archivo `.env.local` tenga el formato correcto
- Reinicia el servidor de desarrollo después de cambiar `.env.local`

### Error: "Email not confirmed"
- **Solución**: 
  - Revisa tu email y confirma la cuenta
  - O desactiva la confirmación de email en Settings > Authentication > Email Auth

### No puedo acceder a /admin
- **Solución**: Asegúrate de haber actualizado tu perfil a "admin" con el SQL del Paso 6
- Verifica en Table Editor que tu usuario tenga `role = 'admin'`

---

## Próximos Pasos

Una vez que todo esté configurado:

1. ✅ Crea tu primer curso desde `/admin/courses/new`
2. ✅ Agrega módulos y lecciones
3. ✅ Publica el curso
4. ✅ Inscríbete como estudiante y prueba el flujo completo
5. ✅ Despliega en Vercel cuando estés listo

---

¿Necesitas ayuda con algún paso específico? Revisa el README.md principal para más información.

