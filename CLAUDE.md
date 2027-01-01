# Ritmo: notas para continuar

App web instalable (PWA) de ciclo, comida, entreno y bienestar, sin costo. JavaScript, HTML y CSS sin dependencias.
La persona dueña no programa: habla en español sencillo, sin tecnicismos.

## Dónde está cada cosa
- `fuente/`: código que se edita (`app.js`, `data.js`, `dibujos.js`, `red.js`, `index.html`).
- La raíz es la versión publicada. No la edites a mano: `python3 fuente/build_web.py` la genera y cambia la versión de `sw.js`.
- Pruebas: `bash fuente/pruebas/probar.sh`. Todas deben terminar en `[]` o `true`.
- Publicar: enviar a `main`. GitHub Pages sirve https://juanma94ro-cmd.github.io/ritmo/

## Reglas
- **No cambiar la dirección web ni el nombre del repositorio, ni transferirlo**: los datos viven en cada celular, ligados a esa dirección.
- Lo guardado (`localStorage` `ritmo-v1`) debe seguir abriendo en cada versión nueva.
- Sin costo, sin claves ni datos personales en el repositorio, que es público.
- Tono amable, sin castigos ni compensaciones. No diagnosticar.
- Diseño: Poppins; naranja, lila, crema y verde; salud en vino para mujeres y verde para hombres. Sin pelotas de tenis ni plantillas rosadas. Dibujos SVG propios, no emojis. Letra de 13 px o más, botones de 44 px, sin desbordes a 340 px.
- El ciclo guía comida, entreno y calorías en mujeres. Los hombres no ven ciclo ni temperatura.

- El día no termina a medianoche: `hoy()` sigue en el día anterior hasta las 5 a. m., hasta que se anota el sueño o se toca *Ya me voy a dormir*. No usar `new Date()` para saber el día.
- En mujeres con ciclo la semana de entreno se arma según la fase de cada fecha (`semF`): 2 días en la regla, 4 como mucho en la lútea.
- El aprendizaje (`learn`) se calcula solo en el celular y solo si la persona lo autorizó (`profile.auth.ap`). No hay recogida central de datos: haría falta otra autorización, servidor y revisión legal.

- Poco texto: lo principal a la vista y el resto en `fold()` (secciones plegables). Las pruebas las abren con `abre.js`.
- Qué entrenar lo decide `sug()` (sobre `rec()`): fase, energía y sueño (`sue()`), con los deportes de la persona y una sola razón.
- Foto del reloj: se lee en el celular con Tesseract (`fuente/lector/`, 7 MB, solo se descarga al usarla) y `leeReloj()`. La persona revisa antes de guardar.
- Foto de comida: pasa por la app de Claude de la persona (compartir y pegar). Hacerlo automático necesita un servicio de IA con clave guardada en el servidor, nunca aquí.

## Pareja (activa)
- Proyecto de Supabase `ritmo` (gratuito, separado del de Café Payaso, que no se toca), función `pareja` con *Verify JWT* apagado: valida cada petición por su cuenta. Código en `fuente/servidor/`.
- De ida y vuelta con un solo código: el segundo canal sale del código + `~` (`abreV`, `miK`, `RED.llave`). El servidor no cambió.
- Solo guarda datos cifrados con el código de la pareja. Dirección en `fuente/servidor/url.txt`.
- El plan gratuito pausa el proyecto tras una semana sin uso: se reactiva desde Supabase.
- Se comparte con dibujos (`PIC`, `estCard`) y le aparece una tarjeta con un solo consejo. Sin WhatsApp ni mensajes escritos, a pedido de la dueña.
- `fuente/pruebas/probar.sh` prueba sin servidor; `t21.js` con `LIVE=1` prueba el servidor real.

## Pendiente
- Más adelante la dueña quiere un chat dentro de Pareja; por ahora no.
- Probar en dos teléfonos reales los avisos de pareja.
- Probar en teléfonos reales foto, dictado y paso a la app de Claude.
- Aclarar un cambio pedido en Progreso que llegó cortado.
