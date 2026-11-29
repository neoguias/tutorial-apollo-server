export const typeDefs = `#graphql
  type Query {
    nombre: String
  }
`;

export const resolvers = {
  Query: {
    nombre: () => 'Edu Lazaro',
  },
};
