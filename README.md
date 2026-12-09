# Catálogo Etnobotánico y Sistema de Información - v2.0

**Preparatoria Oficial Núm. 56** (CCT 15EBH0142M) | Santiago Yeche, Jocotitlán, Estado de México  
**Asignatura:** SISTEMAS DE INFORMACIÓN | **Docente:** Mtro. Héctor Molina Becerril  

## Novedades v2.0
- **Apartado de Captura Etnobotánica**: Formulario modal con pestañas para registrar nuevos productos elaborados y nuevas recetas/prescripciones de curación tradicional.
- **Inserción Directa en Supabase**: Conexión asíncrona a las tablas `producto`, `padecimiento`, `formulacion` y `prescripcion`.
- **Filtros en Tiempo Real**: Refresco automático de la vista del catálogo tras guardar nuevas preparaciones.

## Configuración en Supabase
Para permitir la captura pública desde la página web, ejecuta estas políticas RLS en el SQL Editor de Supabase:

```sql
CREATE POLICY "Permitir inserción pública de productos" ON producto FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir inserción pública de plantas" ON planta FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir inserción pública de padecimientos" ON padecimiento FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir inserción pública de formulaciones" ON formulacion FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir inserción pública de prescripciones" ON prescripcion FOR INSERT WITH CHECK (true);
```
