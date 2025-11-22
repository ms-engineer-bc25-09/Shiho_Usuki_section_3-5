// src/theme.ts
import { extendTheme } from '@chakra-ui/react';

// カスタムテーマを定義
const theme = extendTheme({
  styles: {
    global: {
      // 全体のスタイルを設定
      body: {
        bg: 'gray.100',
        color: 'black',
      },
    },
  },
});

export default theme;