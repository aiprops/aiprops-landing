# Actualización de preventa AI ADVANTAGE
Base: AIPROPS_NEXT_actualizacion.zip. No se modificó api/lead.js ni next.js ni las páginas de soluciones.

Subir los archivos de este paquete a una rama nueva desde la rama que actualmente despliega Vercel. Revisar diff y Preview antes de merge. El paquete de cambios contiene rutas relativas a la raíz del repositorio. No subir el ZIP como archivo único. No modificar DNS ni variables Resend.

Antes de publicar: comprobar en Stripe live los tres enlaces, importes, moneda, límites 15/15/5, métodos inmediatos, impuestos y condiciones; mantener Professional inactivo en Stripe hasta el cambio de etapa. Revisar condiciones comerciales propuestas (72h, cancelación, transferencias, materiales), plataforma de cuatro horas, disponibilidad de sesión y grabación. La aceptación en la web no sustituye registro de aceptación en Stripe; configurar términos en checkout si procede. No hay webhook ni confirmación automática de pago. Verificar pagos en Dashboard y confirmar inscripción manualmente. El formulario Resend es solo consulta, no reserva.

Para cambiar a Professional: editar assets/next/presale.js, standardTier = 'professional'; desactivar Founders en Stripe y activar Professional; actualizar textos de promoción en index.html, next/index.html y next/ai-advantage/index.html. El enlace Professional está en código público, no se protege por ocultarlo; mantenerlo desactivado en Stripe. No se muestran cupos restantes en tiempo real.

Pruebas: navegar desde Home a NEXT y AI Advantage, comprobar enlaces y precios sin pagar, comprobar aceptación de condiciones, verificar que Professional esté deshabilitado, enviar consulta de prueba y verificar Resend, probar flujo en Stripe Sandbox con enlaces de prueba separados; no utilizar tarjetas de prueba en Live. Revisar celular, páginas de soluciones, videos y enlaces existentes. No compartir credenciales ni claves.
