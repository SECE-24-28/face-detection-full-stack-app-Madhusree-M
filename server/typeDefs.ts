export const typeDefs = `#graphql

type User {
  id: ID!
  name: String!
  email: String!
}

type AuthResponse {
  token: String!
  user: User!
}

type Query {
  me: User
}

type Mutation {

  signup(
    name: String!
    email: String!
    password: String!
  ): AuthResponse!

  login(
    email: String!
    password: String!
  ): AuthResponse!
}
`;