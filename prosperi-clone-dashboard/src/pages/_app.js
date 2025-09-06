import AppLayout from '@/components/layout/Layout';
import '@/styles/globals.css'
import { ChakraBaseProvider } from '@chakra-ui/react'
import AppTheme from "../utils/theme";
import "animate.css";
import { QueryClient, QueryClientProvider } from 'react-query';
import { SessionProvider } from "next-auth/react";

// Create a react-query client
const queryClient = new QueryClient()

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  return (
    <SessionProvider session={session}>
      {/* providing the react-query client to the whole app */}
      <QueryClientProvider client={queryClient}>
        {/* chakra ui based provider */}
        <ChakraBaseProvider theme={AppTheme}>
          {/* app layout (navbar, sections) */}
          <AppLayout>
            <Component {...pageProps} />
          </AppLayout>
        </ChakraBaseProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
}