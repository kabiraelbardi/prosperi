import "animate.css";
import "../styles/styles.css";
import dynamic from "next/dynamic";

const MobileLayout = dynamic(() => import('@/components/layouts/MobileLayout'), {
  ssr: false
});

import { ChakraProvider } from '@chakra-ui/react';
import { QuestionnaireProvider } from "@/context/Questionnaire";
import { UserProgressProvider } from "@/context/UserProgress";
import { SessionProvider } from "next-auth/react";
import { SimulatorProvider } from "@/context/Simulator";
import AppTheme from "../utils/theme";
import { TranslationProvider } from "@/context/Translation";

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  return (
    <SessionProvider session={session}>
      {/* Client Route Guard */}
      {/* <RouteGuard> */}
        {/* Translation data provider */}
        <TranslationProvider>
          {/* Tracking users Levels (cash, streaks, lessons, courses level, etc...) */}
          <UserProgressProvider>
            {/* 
              Questionnaire Provider (store Quiz answers in a context)
              waiting for user to give his email 
            */}
            <QuestionnaireProvider>
              {/* 
                Simulator Provider (fetching data once!)
              */}
              <SimulatorProvider>
                {/* Chakra UI provider */}
                <ChakraProvider theme={AppTheme}>
                  {/* Mobile Like Design layout */}
                  <MobileLayout>
                      {/* User Progress State Provider */}
                      <Component {...pageProps} />
                  </MobileLayout>
                </ChakraProvider>
              </SimulatorProvider>
            </QuestionnaireProvider>
          </UserProgressProvider>
        </TranslationProvider>
      {/* </RouteGuard> */}
    </SessionProvider>
  );
}