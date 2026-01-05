# Crear Usuario Administrador

Este documento explica cómo crear un usuario administrador en Supabase paso a paso.

## Paso 1: Crear el Usuario en Authentication

1. **Ve a Supabase Dashboard:**
   - Accede a [Supabase Dashboard](https://supabase.com/dashboard)
   - Selecciona tu proyecto "Nuevainglaterra"

2. **Crear el usuario:**
   - Ve a **Authentication** > **Users** en el menú lateral
   - Haz clic en el botón **"Add user"** o **"Create new user"**
   - Completa el formulario:
     - **Email**: `admin@nuevainglaterra.com` (o el email que prefieras)
     - **Password**: Crea una contraseña segura (ej: `Admin123!`)
     - **Auto Confirm User**: ✅ Activa esta opción (importante para que pueda iniciar sesión inmediatamente)
   - Haz clic en **"Create user"**

3. **Obtener el UUID del usuario:**
   - Una vez creado el usuario, aparecerá en la lista de usuarios
   - Haz clic en el usuario recién creado para ver sus detalles
   - **Copia el UUID** que aparece en la sección de detalles del usuario (es un string largo como: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`)
   - **IMPORTANTE**: Copia TODO el UUID completo

## Paso 2: Crear el Perfil de Administrador

1. **Ve al SQL Editor:**
   - En el menú lateral, ve a **SQL Editor**
   - Haz clic en **"New query"** si no tienes una consulta abierta

2. **Ejecuta el SQL:**
   - Copia el siguiente SQL
   - **REEMPLAZA** `TU_UUID_AQUI` con el UUID real que copiaste en el paso anterior
   - Ejecuta la consulta (⌘⏎ o haz clic en "Run")

```sql
INSERT INTO profiles (id, full_name, role)
VALUES ('TU_UUID_AQUI', 'Administrador', 'admin')
ON CONFLICT (id) DO UPDATE SET role = 'admin';
```

**Ejemplo:**
Si tu UUID es `a1b2c3d4-e5f6-7890-abcd-ef1234567890`, el SQL sería:

```sql
INSERT INTO profiles (id, full_name, role)
VALUES ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Administrador', 'admin')
ON CONFLICT (id) DO UPDATE SET role = 'admin';
```

3. **Verificar que funcionó:**
   - Deberías ver un mensaje de éxito: "Success. No rows returned"
   - Puedes verificar ejecutando:

```sql
SELECT id, full_name, role FROM profiles WHERE role = 'admin';
```

## Paso 3: Iniciar Sesión

Una vez creado el usuario administrador:

1. Ve a tu aplicación: `http://localhost:3002/login`
2. Ingresa las credenciales:
   - **Email**: El email que usaste (ej: `admin@nuevainglaterra.com`)
   - **Password**: La contraseña que configuraste
3. Haz clic en "Iniciar Sesión"
4. Serás redirigido automáticamente a `/admin`

## Notas Importantes

- ⚠️ **NO uses el texto literal `'USER_UUID_AQUI'`** - Debes reemplazarlo con el UUID real
- El UUID debe tener el formato correcto (con guiones)
- Asegúrate de copiar TODO el UUID sin espacios adicionales
- El usuario debe tener "Auto Confirm User" activado para poder iniciar sesión inmediatamente
- Solo los usuarios con `role = 'admin'` en la tabla `profiles` pueden acceder a `/admin/*`

## Solución de Problemas

### Error: "invalid input syntax for type uuid"
- **Causa**: Estás usando el texto literal `'USER_UUID_AQUI'` en lugar del UUID real
- **Solución**: Primero crea el usuario en Authentication y copia su UUID real

### Error: "duplicate key value violates unique constraint"
- **Causa**: Ya existe un perfil con ese UUID
- **Solución**: El `ON CONFLICT DO UPDATE` actualizará el rol a 'admin' automáticamente

### No puedo iniciar sesión después de crear el usuario
- Verifica que "Auto Confirm User" esté activado
- Verifica que el email y contraseña sean correctos
- Verifica que el perfil se haya creado correctamente con el rol 'admin'
