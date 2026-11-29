import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

import { typeDefs, resolvers } from './schema.js';

const servidor = new ApolloServer({ typeDefs, resolvers });

const { url } = await startStandaloneServer(servidor, {
  listen: { port: 4000 },
});

console.log(`El servidor está esperando en la URL ${url}`);
