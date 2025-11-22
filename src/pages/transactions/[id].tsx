// src/pages/transactions/[id].tsx
import { Box, Text } from '@chakra-ui/react';
import { useRouter } from 'next/router';

const TransactionDetail = () => {
  const router = useRouter();
  const { id } = router.query;

  // 仮のデータを表示するための例
  const transaction = {
    date: '2023-09-05',
    type: 'expense',
    category: 'Food',
    amount: 50,
    memo: 'Lunch',
  };

  return (
    <Box p={4}>
      <Text fontSize="2xl" mb={4}>取引詳細</Text>
      <Text>日付: {transaction.date}</Text>
      <Text>種類: {transaction.type === 'income' ? '収入' : '支出'}</Text>
      <Text>カテゴリー: {transaction.category}</Text>
      <Text>金額: ${transaction.amount}</Text>
      <Text>メモ: {transaction.memo}</Text>
    </Box>
  );
};

export default TransactionDetail;