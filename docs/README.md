# INFINITO Racing · Comparador de vueltas de iRacing

Abre `index.html` en un navegador moderno o publica el contenido estático de esta carpeta. No hace falta instalar paquetes. Para servir en local desde la raíz del repositorio puedes usar `python -m http.server 8080 --bind 127.0.0.1 --directory docs` y abrir http://127.0.0.1:8080.

1. Arrastra los archivos .ibt de Documentos/iRacing/telemetry juntos. Se procesan de uno en uno en un Web Worker, sin enviar los datos a un servidor. Otra sesión vacía el panel.
2. Elige circuito, coche y dos vueltas. Por defecto se priorizan las normales sin incremento de incidencias y después las más rápidas. El símbolo ≈ identifica un tiempo estimado entre cruces. La tabla no certifica la validez oficial.
3. Reproduce desde meta, pausa o elige la velocidad. Los coches usan tiempo transcurrido, posición y orientación del simulador. Los bordes son esquemáticos y los iconos están ampliados. Sin GPS quedan las gráficas.
4. Selecciona un intervalo en metros y pulsa Analizar tramo para superponer las trazadas. Pulsa Tramo a cámara lenta para reproducir desde un segundo antes. El buscador automático recorre ventanas de hasta 180 m cada 2 m y destaca la mayor diferencia absoluta de parciales. No equivale necesariamente a una curva.
5. Pulsa las gráficas para comparar datos en el mismo metro. El marcador corresponde al último punto alcanzado por ambos. La diferencia es tiempo de la segunda vuelta menos tiempo de referencia. Los coches pueden estar en posiciones distintas en ese instante.
6. Guarda una captura PNG o graba la animación desde el inicio a la velocidad seleccionada. Mantén la pestaña en primer plano hasta el final. El vídeo se genera en tiempo real mediante MediaRecorder, en MP4 o WebM según el navegador.

## Límites y pruebas

El lector necesita dos cruces de meta consecutivos en el mismo archivo. Descarta fragmentos, pasos por el puesto de boxes y saltos de tiempo de más de medio segundo. No une archivos ni distingue automáticamente condiciones de pista. Las vueltas Joker se etiquetan si existe SessionOnJokerLap. El avance por distancia usa el primer paso hacia delante y no representa bien maniobras marcha atrás. Se conservan las muestras en memoria hasta recargar la página.

Ejecuta `node docs/test.cjs` para las pruebas sin datos y `node docs/test.cjs RUTA` para comprobar una carpeta. La opción adicional `--winton` valida el juego de prueba original de Winton del 29/12/2026, sin incluir las grabaciones. Para repetir esa comparación selecciona V13 y V17, de 200 a 380 m. La diferencia local es de unos 2,01 s.
