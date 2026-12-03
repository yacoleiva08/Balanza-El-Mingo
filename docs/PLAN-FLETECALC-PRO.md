# FleteCalc Pro — plan de evolución

## Objetivo

Convertir FleteCalc Pro en una plataforma para transportistas de toda Argentina, integrada en el sitio Balanza El Mingo y accesible desde el mismo dominio.

Se contemplan dos modalidades de cuenta:
- **Camionero particular:** administra sus propios camiones, viajes, gastos, mantenimiento y resultados.
- **Empresa de transporte:** administra una organización, varios camiones, choferes y usuarios con permisos.

## Funciones previstas

1. Cotizador de viajes: conservar el cálculo actual de combustible cargado/vacío, cubiertas, aceite, chofer, costos fijos, peajes y extras.
2. Flota: alta y edición de camiones, patentes, configuración y kilometraje.
3. Combustible: cargas, litros, precio, estación, kilometraje y consumo.
4. Mantenimiento: servicios, reparaciones, cubiertas, vencimientos y recordatorios.
5. Gastos e ingresos: registro por viaje, camión y período.
6. Rentabilidad y estadísticas: resultados por viaje, camión, chofer y período.
7. Historial sincronizado en la nube y exportación.
8. Usuarios y permisos para empresas.
9. Administración de suscripciones, vencimientos y estado de cuenta.

## Modelo de cuentas

- Cada cuenta individual tendrá un identificador propio.
- Cada empresa tendrá un identificador de organización.
- Los datos se asociarán al propietario o a la organización correspondiente.
- Los usuarios de una empresa accederán únicamente a los recursos autorizados por su rol.
- El administrador de la plataforma tendrá permisos separados de los usuarios clientes.

## Revisión técnica del estado actual

El sitio actual ya reúne la página institucional y el módulo FleteCalc Pro en un único index.html. El cotizador existente debe conservarse como referencia funcional durante la evolución.

Antes de ofrecer el servicio comercialmente, hay que corregir estos riesgos detectados en el código actual:

- La clave de administrador está escrita en el JavaScript del navegador; cualquier visitante puede inspeccionarla.
- Hay accesos de demostración visibles en la pantalla de ingreso.
- La sesión se representa con datos guardados en localStorage, por lo que no equivale a autenticación segura.
- El historial y los parámetros del cotizador se guardan localmente y no se sincronizan de forma fiable entre dispositivos.
- Los datos de suscriptores y los precios globales se consultan desde el cliente. El acceso real debe quedar limitado por autenticación y reglas de seguridad de Firestore.
- El identificador de dispositivo guardado en el navegador no es una protección suficiente para controlar licencias.

## Etapas de implementación

### Etapa 1 — Base segura
- Incorporar Firebase Authentication.
- Definir perfiles de usuario, organizaciones y roles.
- Diseñar reglas de Firestore que apliquen aislamiento por usuario y empresa.
- Trasladar las operaciones administrativas a un entorno confiable; nunca dejar claves secretas en el frontend.
- Mantener intacta la publicación actual hasta validar la nueva versión.

### Etapa 2 — Datos y flota
- Migrar parámetros e historial a Firestore sin mezclar información entre cuentas.
- Incorporar camiones y, para empresas, choferes y miembros.
- Añadir combustible, mantenimiento y gastos.

### Etapa 3 — Rentabilidad y reportes
- Paneles por viaje, camión, chofer y período.
- Exportación de información y estadísticas.

### Etapa 4 — Suscripciones
- Definir planes y precios.
- Implementar pagos y renovaciones con un proveedor compatible con Argentina.
- Validar altas, vencimientos, cancelaciones y comprobantes.

### Etapa 5 — Prueba y publicación
- Probar con un grupo reducido de camioneros y empresas.
- Verificar permisos, sincronización, cálculos y experiencia móvil.
- Publicar mediante una revisión controlada, conservando la versión estable para volver atrás.

## Condiciones para publicar

- No reemplazar la rama main hasta aprobar y probar la versión nueva.
- No reutilizar la clave administrativa expuesta en el código actual.
- No considerar segura la base de datos hasta desplegar y probar las reglas de Firestore.
- No activar cobros reales hasta validar el flujo de pagos y suscripciones.
- Conservar la web institucional, el dominio y el cotizador existente durante la transición.
