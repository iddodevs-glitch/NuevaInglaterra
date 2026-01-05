# Debug: Admin Navbar no aparece en /dashboard

## Pasos para verificar:

1. **Verificar que el usuario es admin en Supabase:**
   - Ve a Supabase Dashboard > SQL Editor
   - Ejecuta:
   ```sql
   SELECT id, full_name, role FROM profiles WHERE role = 'admin';
   ```
   - Deberías ver tu usuario con `role = 'admin'`

2. **Verificar que estás logueado como el usuario admin:**
   - En el navegador, abre la consola (F12 o Cmd+Option+I)
   - Ve a la pestaña "Application" o "Almacenamiento"
   - Verifica las cookies o localStorage
   - Asegúrate de que estás logueado

3. **Recargar la página:**
   - Presiona Ctrl+Shift+R (Windows) o Cmd+Shift+R (Mac) para hacer un hard refresh
   - O cierra sesión y vuelve a iniciar sesión

4. **Verificar errores en la consola:**
   - Abre la consola del navegador (F12)
   - Busca errores en rojo
   - Si hay errores, cópialos y revísalos

5. **Verificar que estás en /dashboard (no /admin):**
   - La URL debe ser: `http://localhost:3002/dashboard`
   - No debe ser: `http://localhost:3002/admin`

## Si el problema persiste:

1. Verifica que el componente AdminNavbar existe en `components/AdminNavbar.tsx`
2. Verifica que las traducciones existen en `lib/i18n/translations.ts`:
   - `admin.nav.createAdmin`
   - `admin.nav.createTeacher`
   - `admin.nav.createStudent`
   - `admin.nav.settings`

3. Verifica que el layout del dashboard está usando el código correcto en `app/(dashboard)/dashboard/layout.tsx`

