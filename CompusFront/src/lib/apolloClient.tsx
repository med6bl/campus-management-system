import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

const httpLink = createHttpLink({
  uri: 'http://localhost:9090/graphql', // API Gateway GraphQL endpoint
});

const authLink = setContext((_, { headers }) => {
  // Add authentication tokens here if needed
  return {
    headers: {
      ...headers,
      'Content-Type': 'application/json',
    }
  };
});

export const apolloClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
    },
  },
});