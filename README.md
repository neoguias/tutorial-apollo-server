# Tutorial de Apollo Server

Servidor de ejemplo del tutorial [Apollo: qué es y cómo se utiliza](https://www.neoguias.com/apollo/) de Neoguias. Usa Apollo Server 5 con `startStandaloneServer` y expone una única consulta, `nombre`, que devuelve `Edu Lazaro`.

## Requisitos

- Node.js 22.12 o superior

## Instalación

```bash
npm install
```

## Uso

```bash
npm start
```

El servidor escucha en `http://localhost:4000/`. Compruébalo con `curl`:

```bash
curl -X POST \
  -H "Content-Type: application/json" \
  --data '{ "query": "{ nombre }" }' \
  http://localhost:4000/
```

La respuesta debería ser:

```json
{"data":{"nombre":"Edu Lazaro"}}
```

Para probarlo desde una aplicación de React, usa el repositorio [tutorial-apollo-server-client](https://github.com/neoguias/tutorial-apollo-server-client).

## Pruebas

```bash
npm test
```

La prueba usa `server.executeOperation`, que ejecuta la consulta sin abrir ningún puerto.

## Archivos

- `schema.js`: esquema (`typeDefs`) y resolvers.
- `index.js`: arranca el servidor.
- `schema.test.js`: prueba con Vitest.

## Nota sobre las dependencias

`package.json` fuerza `@graphql-tools/utils` a la versión `^12.1.0` mediante `overrides`, porque la 12.0.1 que instala `@apollo/server` por defecto tiene una vulnerabilidad conocida (prototype pollution, GHSA-c4qx-w738-7hr3). Puedes quitar el `override` cuando `@apollo/server` actualice esa dependencia.

## Licencia

MIT. Consulta [LICENSE.md](LICENSE.md).
