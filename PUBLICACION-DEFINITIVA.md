# AIPROPS NEXT — versión comercial definitiva

Subir los archivos a una rama basada en la rama de producción actual. Mantener las variables de Resend. Probar en Vercel Preview antes de fusionar.

- Founders $97 y Executive $247 disponibles en la web; Professional $147 no disponible inicialmente. Mantener su enlace desactivado en Stripe.
- Cuando termine Founders: desactivar su enlace en Stripe, activar Professional, cambiar `standardTier` a `professional` en `assets/next/presale.js`, actualizar precios promocionales y volver a desplegar.
- Verificar límites de Stripe (15/15/5), condiciones, IVU, estado de cuenta, recibos y checkout. La reserva requiere pago verificado; la consulta de orientación no reserva cupos.
- Confirmar pagos manualmente y enviar instrucciones; no hay webhook ni inventario en tiempo real.
- Actualizar imágenes y nombres de los productos en Stripe sin recrear los enlaces.
- Las imágenes de los productos ya no incluyen personas.
- No se incluyen credenciales ni claves nuevas.
