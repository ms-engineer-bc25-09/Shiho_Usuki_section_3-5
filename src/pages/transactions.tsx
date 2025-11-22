import { Box, Table, Thead, Tbody, Tr, Th, Td, Button, Text, Input, Select } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

interface Transaction {
  id: number;
  date: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  memo: string;
}

const Transactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('income');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState<string>('');
  const [memo, setMemo] = useState('');

  const router = useRouter();

  useEffect(() => {
    const fetchTransactions = async () => {
      const res = await fetch('/api/transactions');
      const data = await res.json();
      setTransactions(data);
      setLoading(false);
    };

    fetchTransactions();
  }, []);

  // 新しい取引を追加する関数
  const addTransaction = () => {
    const newTransaction: Transaction = { id: transactions.length + 1, date, type, category, amount: Number(amount), memo };
    setTransactions([...transactions, newTransaction]);

    // フォームのリセット
    setDate('');
    setType('income');
    setCategory('');
    setAmount('');
    setMemo('');
  };

  // ローディング中の表示
  if (loading) {
    return <Text>Loading...</Text>;
  }

  return (
    <Box p={4}>
      <Text fontSize="2xl" mb={4}>月ごとの入出金履歴</Text>
      <Text fontSize="lg">収入: ¥{transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0)}  支出: ¥{transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0)}</Text>

      {/* フォームの作成 */}
      <Box mt={6} mb={4} p={4} borderWidth={1} borderRadius="md">
  <Text fontSize="xl" mb={2}>記録を追加</Text>
  <Input placeholder="日付（yyyy-mm-dd）" value={date} onChange={(e) => setDate(e.target.value)} mb={2} />
  <Select value={type} onChange={(e) => setType(e.target.value as 'income' | 'expense')} mb={2}>
    <option value="income">収入</option>
    <option value="expense">支出</option>
  </Select>
  <Input placeholder="カテゴリ" value={category} onChange={(e) => setCategory(e.target.value)} mb={2} />
  <Input 
    type="number" 
    placeholder="金額（単位は円）" 
    value={amount} 
    onChange={(e) => setAmount(Number(e.target.value))} 
    mb={2} 
  />
  <Text fontSize="sm" color="gray.600">※単位は円です</Text> {/* 単位を示すテキスト */}
  <Input placeholder="メモ" value={memo} onChange={(e) => setMemo(e.target.value)} mb={2} />
  <Button onClick={addTransaction}>追加</Button>
</Box>

      {/* 取引の表示テーブル */}
      <Table variant="simple">
        <Thead>
          <Tr>
            <Th>日付</Th>
            <Th>種類</Th>
            <Th>カテゴリー</Th>
            <Th>金額</Th>
            <Th>メモ</Th>
          </Tr>
        </Thead>
        <Tbody>
          {transactions.map((transaction) => (
            <Tr key={transaction.id}>
              <Td>{transaction.date}</Td>
              <Td>{transaction.type === 'income' ? '収入' : '支出'}</Td>
              <Td>{transaction.category}</Td>
              <Td>¥{transaction.amount}</Td>
              <Td>{transaction.memo}</Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  );
};

export default Transactions;