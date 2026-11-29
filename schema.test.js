import assert from 'node:assert';
import { ApolloServer } from '@apollo/server';
import { expect, it } from 'vitest';

import { typeDefs, resolvers } from './schema.js';

it('devuelve el nombre', async () => {
  const servidor = new ApolloServer({ typeDefs, resolvers });

  const response = await servidor.executeOperation({
    query: '{ nombre }',
  });

  assert(response.body.kind === 'single');
  expect(response.body.singleResult.errors).toBeUndefined();
  expect(response.body.singleResult.data).toEqual({ nombre: 'Edu Lazaro' });
});
