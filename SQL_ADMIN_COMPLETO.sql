INSERT INTO profiles (id, full_name, role)
VALUES ('927c893d-247e-4a47-92ed-7e3cb16c1313', 'Administrador', 'admin')
ON CONFLICT (id) DO UPDATE SET role = 'admin';

