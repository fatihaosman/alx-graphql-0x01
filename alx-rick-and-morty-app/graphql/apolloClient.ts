import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({
    uri: "https://rickandmortyapi.com/graphql"
  }),
  cache: new InMemoryCache()
});

export default client;
//✔ This connects your app to the Rick & Morty GraphQL API.
// InMemoryCache improves performance by caching results.