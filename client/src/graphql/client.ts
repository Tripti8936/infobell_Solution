import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

export const apolloClient = new ApolloClient({
  link: new HttpLink({
    uri: "/graphql",
    credentials: "include", // send the httpOnly JWT cookie
  }),
  cache: new InMemoryCache(),
});
