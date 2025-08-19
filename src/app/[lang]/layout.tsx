import * as React from 'react';
import type { Viewport } from 'next';

import '@/styles/global.css';
import 'react-dates/lib/css/_datepicker.css';

import { getDictionary } from '@/get-dictionary';
import { type LanguageParams } from '@/interfaces/language-params.interface';
import StoreProvider from '@/StoreProvider';
import { Divider } from '@mui/material';
import { Box } from '@mui/system';

// import { DictionaryProvider } from '@/components/core/dictionary-provider/DictionaryContext';
import PublicNav from '@/components/core/layout/Navbar';
import { LocalizationProvider } from '@/components/core/LocalizationProvider';
import { ThemeProvider } from '@/components/core/theme-provider/theme-provider';
import Footer from '@/components/point-identity/Footer';

export const viewport = { width: 'device-width', initialScale: 1 } satisfies Viewport;

interface LayoutProps {
  children: React.ReactNode;
  params: LanguageParams['params'];
}

export default async function Layout({ children, params }: LayoutProps) {
  const dict = await getDictionary(params.lang);

  return (
    <html lang={params.lang}>
      <body style={{ backgroundColor: 'white' }}>
        <LocalizationProvider>
          <ThemeProvider>
            <StoreProvider>
              <PublicNav />
              {/* <DictionaryProvider value={dict}> */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  overflowX: 'hidden',
                  overflowY: 'auto',
                }}
              >
                {children}
              </Box>
              {/* </DictionaryProvider> */}
              <Divider />
              <Footer general={dict.general} />
            </StoreProvider>
          </ThemeProvider>
        </LocalizationProvider>
      </body>
    </html>
  );
}
