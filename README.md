# Tranquera

Maqueta de una app que pone a los productores rurales de una zona en el celular del que pasa
cerca, y que difunde sus ferias y experiencias.

Next.js, App Router, sin backend: los datos son mock y viven en `lib/datos.ts`.

## Lo que la maqueta demuestra

La geolocalización no es la parte difícil. Lo que decide si un mapa así vive es quién carga las
fichas y qué pasa con las que nadie volvió a tocar. La página tiene dos interruptores que se
pueden apretar para ver las dos cosas:

- **Regla de vigencia.** Apagada, el mapa muestra doce puntos y cinco están sin confirmar hace
  meses. Prendida, muestra siete y esconde los otros. Una ficha vieja manda a un turista a
  manejar veinte kilómetros hasta un teléfono que no atiende, así que vencer es mejor que
  mentir.
- **Turista sin señal en la ruta.** El mapa queda con lo que ya se había guardado en el celular,
  con foto, teléfono y cómo llegar. Es justo en la ruta donde se corta la señal y donde el mapa
  hace falta.

Más abajo, el hilo de WhatsApp muestra el otro lado: el productor no instala nada, contesta un
mensaje semanal con un toque y su ficha vuelve al mapa de arriba en el momento.

## Correr en local

```bash
npm install
npm run dev
```

## Deploy

Se importa en Vercel sin ninguna configuración: es un proyecto Next.js estándar y no necesita
variables de entorno.

## Imágenes

Las fotos de `public/img` salen de Openverse, con licencias Creative Commons, recortadas para la
maqueta. En un proyecto real las carga cada productor.
