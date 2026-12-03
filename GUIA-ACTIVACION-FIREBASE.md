# FleteCalc Pro en balanzaelmingo.com.ar

## Estado
La nueva interfaz reemplaza el sistema de códigos en el repositorio. Conecta con el proyecto Firebase EXISTENTE **balanza-el-mingo**, pero **las reglas Firestore y Authentication se configuran en la consola Firebase, no mediante GitHub Pages**. Sin esos dos pasos, los registros y los permisos pueden fallar; no dar de alta clientes hasta verificarlos.

## Lo que debe hacer el titular en Firebase (sin plan Blaze)
1. Abrir https://console.firebase.google.com/project/balanza-el-mingo/overview
2. **Authentication → Sign-in method → Correo/contraseña → Habilitar.** No compartir passwords.
3. **Authentication → Settings → Authorized domains**: confirmar `balanzaelmingo.com.ar` y `www.balanzaelmingo.com.ar` si se usa; GitHub Pages opcional para pruebas.
4. **Firestore Database → Rules**: guardar copia del contenido actual fuera de Firestore y después reemplazarlo por `firestore.rules` de este repositorio y presionar **Publish**. Esto sustituye permisos del sistema anterior de códigos (que no se va a usar) y puede bloquear accesos viejos; no hacerlo si siguen usándose datos anteriores.
5. El administrador usa **balanzaelmingo@gmail.com**, que debe controlar, con correo **verificado** en Firebase Authentication. En la web: crear cuenta (si no existe), iniciar sesión, presionar «Verificar correo de administrador», abrir el enlace recibido, y «Ya verifiqué mi correo». Este control aparece tanto en el frontend como en las reglas de Firestore.
6. Comprobar que el dueño accede al panel de clientes; que otro email, aunque intente simular acceso, **no** puede editar `subscribers`. Probar con dos correos.
7. Crear usuario común y verificar bloqueo hasta que admin lo active por 30 días. Probar un alta después de verificar el pago real y un vencimiento/suspensión.
8. Probar empresa, dueño, operador, lector, revocación, registros, cotizador y datos separados antes de invitar clientes.
9. Confirmar **alias `yacoleiva` y su titular** antes de aceptar transferencias. Precios: ARS $10.000 por mes, renovación manual, no débito automático.
10. Revisar requisitos de protección de datos, condiciones del servicio, facturación y soporte. No ingresar datos de usuarios reales hasta completar seguridad.

## Copia y recuperación
La interfaz anterior se conserva en `backup/index-2026-12-03-sistema-codigos.html` por si hay que revertir. **No se exportaron datos de la base Firestore**. No borrar la base ni sus colecciones sin respaldo independiente.

## Limitaciones
Mercado Pago automático **no está activo**, ni hay Cloud Functions ni Blaze; no se validan transferencias automáticamente. Spark tiene límites gratuitos. El código publicado en GitHub **no instala reglas en Firebase por sí solo**. La interfaz puede publicarse antes, pero para un sistema operativo completo hay que completar todos los pasos de la consola.
