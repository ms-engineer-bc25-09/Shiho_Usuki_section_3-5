// src/pages/_app.tsx
import { ChakraProvider } from '@chakra-ui/react'; // ChakraProviderのインポート
import { AppProps } from 'next/app';
import theme from '../theme'; // カスタムテーマのパスを修正

function MyApp({ Component, pageProps }: AppProps) {
  return (
    // eslint-disable-next-line react/react-in-jsx-scope
    <ChakraProvider theme={theme}> {/* テーマをChakraProviderに渡す */}
      <Component {...pageProps} />
    </ChakraProvider>
  );
}

export default MyApp;