INSERT INTO sedes (id_sedes, nombre, activo, fecha_creacion)
VALUES (1, 'Default Sede 1', true, NOW()),
       (2, 'Default Sede 2', true, NOW())
ON CONFLICT (id_sedes) DO NOTHING;