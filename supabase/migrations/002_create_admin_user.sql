-- Script para crear usuario administrador
-- Este script debe ejecutarse manualmente en Supabase SQL Editor
-- O usar el script de seed después de crear el usuario manualmente

-- NOTA: Este script asume que ya tienes un usuario creado en auth.users
-- Para crear el usuario administrador, sigue estos pasos:

-- 1. Ve a Supabase Dashboard > Authentication > Users
-- 2. Crea un nuevo usuario con:
--    - Email: admin@nuevainglaterra.com (o el que prefieras)
--    - Password: (configura una contraseña segura)
-- 3. Copia el UUID del usuario recién creado
-- 4. Ejecuta este SQL reemplazando 'USER_UUID_AQUI' con el UUID del usuario

-- Insertar perfil de administrador (reemplaza USER_UUID_AQUI con el UUID real)
-- INSERT INTO profiles (id, full_name, role)
-- VALUES ('USER_UUID_AQUI', 'Administrador', 'admin')
-- ON CONFLICT (id) DO UPDATE SET role = 'admin';

-- O usar esta función para crear usuario admin directamente desde la aplicación:
-- Esta función requiere permisos de service_role, no puede ejecutarse desde la aplicación cliente

