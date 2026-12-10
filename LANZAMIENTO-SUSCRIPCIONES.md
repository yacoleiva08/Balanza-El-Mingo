# Lanzamiento comercial de FleteCalc Pro — Balanza El Mingo

**Estado de revisión (10/12/2026): listo para preparar pruebas, NO habilitado para cobrar automáticamente.**

Esta rama evita cambiar la web en producción. El sitio actual contiene la presentación de FleteCalc Pro, altas con email/contraseña, cotizador, administración de suscripciones, renovación de 30 días y suspensión manual; los registros están preparados para Firestore. **No se verificó el estado de la consola Firebase ni se cobraron pagos de prueba.**

## Modelo de venta inicial sin gastos de backend
1. Un cliente visita https://balanzaelmingo.com.ar y entra a FleteCalc Pro.
2. Registra una cuenta con su correo y contraseña. Su acceso queda pendiente.
3. Contacta a Balanza El Mingo por WhatsApp y confirma **precio vigente**, alias y titular. **No** pagar a un alias sin verificarlo.
4. El titular confirma en su cuenta bancaria o de Mercado Pago que el dinero realmente ingresó (un comprobante enviado no es prueba suficiente).
5. El titular entra con su cuenta **balanzaelmingo@gmail.com**, correo verificado, abre Panel Admin y crea al suscriptor con el **UID exacto** de Firebase Authentication. Los campos nombre/patente/email no sustituyen al UID.
6. La licencia dura 30 días. Renovar la licencia solo al confirmar el nuevo pago. Suspender desde el panel cuando corresponda.
7. El cliente gestiona sus viajes, costos y flota desde su propia cuenta. Confirmar que cada cliente ve solo sus datos.

**Importante:** el plan actualmente anunciado cuesta **$10.000 ARS por 30 días**, con renovación **manual**. No anunciarlo como débito automático; no se integra Mercado Pago en el código existente.

## Lista de habilitación obligatoria

- [ ] Confirmar que https://balanzaelmingo.com.ar responde y carga el index de la versión que se quiere publicar.
- [ ] Confirmar control del correo administrativo balanzaelmingo@gmail.com y que esté marcado verificado en Firebase Auth.
- [ ] Habilitar Authentication > Correo/contraseña en el proyecto Firebase correcto.
- [ ] Configurar los dominios autorizados (dominio con y sin www, según el despliegue).
- [ ] Respaldar/exportar datos Firestore actuales **antes** de publicar nuevas reglas.
- [ ] Comparar las reglas activas de Firestore con firestore.rules. Publicarlas manualmente desde Firebase (subir a GitHub no las instala).
- [ ] Correr pruebas de reglas con emulador y comprobar permisos reales con 2 usuarios de prueba.
- [ ] Verificar que cuenta sin licencia no puede escribir ni leer información del negocio.
- [ ] Verificar que un usuario corriente **no** puede crear o renovar subscribers ni modificar config/pricing.
- [ ] Verificar que admin puede dar de alta/renovar/suspender y que el vencimiento bloquea los datos protegidos.
- [ ] Comprobar aislamiento de empresas/operadores/lectores y uso desde celular.
- [ ] Confirmar el alias y la cuenta receptora antes de publicitar pagos.
- [ ] Publicar condiciones del servicio, privacidad, soporte, cancelación, facturación y datos de contacto adecuados a la operación en Argentina.
- [ ] Probar todo el circuito con 1 cuenta ficticia y sin clientes reales.
- [ ] Mantener una copia de seguridad de la información de producción.

## Comportamientos y riesgos detectados en el código
- La versión de lanzamiento está montada sobre **GitHub Pages**, con HTML y JavaScript cliente + Firebase. **No hay backend de pagos** en este repositorio.
- El administrador se identifica en el código cliente por email **y correo verificado**; la seguridad real depende de que Firestore tenga reglas equivalentes activas.
- La creación de licencia usa `new Date(Date.now()+30*86400000)`; equivale a 30 días corridos, no a un mes calendario.
- La UI usa un estado `status: 'suspended'` y un `expiresAt` antiguo para revocar, mientras que la regla `active(uid)` verifica principalmente el vencimiento. No crear licencias activas por error.
- Los archivos de GitHub **no** permiten verificar el estado real de Firebase; se debe inspeccionar la consola y probarlo.
- No se implementó integración con Mercado Pago ni se verifican pagos automáticamente. No colocar tokens privados en el HTML ni en GitHub.
- La edición futura debe añadir validación de eventos/notificaciones (webhooks) del lado servidor antes de automatizar altas por pagos.

## Futura automatización de cobro recurrente
Mercado Pago tiene una API de Suscripciones, pero requiere configurar cuenta vendedora, autorizaciones de cobro, servidor seguro que conserve el access token, webhooks autenticados y sincronización de estados de pago/licencia.
Documentación: https://www.mercadopago.com.ar/developers/es/docs/subscriptions/overview

Antes de conectar automatizaciones hay que decidir si se migra a Firebase Blaze/Cloud Functions o se usa un servidor alternativo seguro. No conectar un token secreto ni simular verificación de pagos desde JS público.

## Cómo probar reglas localmente

```sh
npm install
npm run test:emulator
```

Se requiere Java para el emulador de Firestore y Node.js compatible. Este comando prueba las reglas del archivo, **no** garantiza que ya estén publicadas en Firebase.

## Protocolo ante problemas
Si falla la autenticación: verificar método correo/contraseña y dominios.
Si falla el alta: verificar que UID se corresponde con el usuario y que las reglas están publicadas.
Si falla la lectura: inspeccionar `expiresAt`, estado de la licencia y permisos de Firestore.
Si no se acredita un pago: **no activar** una licencia; verificarlo en el proveedor de pago.
Si se requiere deshacer el despliegue: el sitio principal se conserva sin modificación en esta rama; el backup anterior está en `backup/`.
