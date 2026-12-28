# Ritmo: notas para continuar

App web instalable (PWA) de ciclo, comida, entreno y bienestar, sin costo. JavaScript, HTML y CSS sin dependencias.
La persona dueña no programa: habla en español sencillo, sin tecnicismos.

## Dónde está cada cosa
- `fuente/`: código que se edita (`app.js`, `data.js`, `red.js`, `index.html`).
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

## Pareja (activa)
- Proyecto de Supabase `ritmo` (gratuito, separado del de Café Payaso, que no se toca), función `pareja` con *Verify JWT* apagado: valida cada petición por su cuenta. Código en `fuente/servidor/`.
- Solo guarda datos cifrados con el código de la pareja. Dirección en `fuente/servidor/url.txt`.
- El plan gratuito pausa el proyecto tras una semana sin uso: se reactiva desde Supabase.
- `fuente/pruebas/probar.sh` prueba sin servidor; `t21.js` con `LIVE=1` prueba el servidor real.

## Pendiente
- Probar en dos teléfonos reales los avisos de pareja.
- Probar en teléfonos reales foto, dictado y paso a la app de Claude.
- Aclarar un cambio pedido en Progreso que llegó cortado.
