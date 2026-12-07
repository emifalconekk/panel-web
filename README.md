# panel-web

Web del panel de entrenamiento: React + Vite + TypeScript. Dos pantallas:

- **Hoy:** estado del día (sueño, HRV, Body Battery), veredicto, sesión con ajuste por calor y la semana. Todo calculado por código en la API.
- **Chat:** una conversación por sesión con el agente de IA. Si la IA propone un cambio, se aprueba con un botón y la sesión llega al reloj.

## Levantarla

Necesita la API andando en `http://localhost:8000` (ver `panel-api`).

```
npm install
npm run dev
```

Abre `http://localhost:5173`. Vite reenvía `/hoy`, `/chats` y `/propuestas` a la API, así que la web no necesita CORS.

## En el celular

`npm run celular` compila la web y la sirve en el puerto 4173 con el mismo reenvío a la API. Un túnel de Cloudflare la publica en `https://panel.emifalconek.win` y Cloudflare Access pide el email antes de entrar.

1. Con la API y `npm run celular` andando, se levanta el túnel: `cloudflared tunnel run panel`.
2. En el celular se abre `https://panel.emifalconek.win` y se elige "Agregar a pantalla de inicio". Queda como una app, con su ícono.

La PC tiene que estar prendida: la API, Postgres y Langfuse corren ahí.

## Controles

```
npm run check    # ESLint, Knip, tests y build
```
