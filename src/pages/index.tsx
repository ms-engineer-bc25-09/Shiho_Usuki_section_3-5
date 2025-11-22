import React from 'react';
import useSWR from 'swr';
import IncomeExpenseList from '../components/IncomeExpenseList';

const fetcher = (url: string) => fetch(url).then(res => res.json());

const Home: React.FC = () => {
  const { data, error } = useSWR('/api/income-expense', fetcher);

  if (error) return <div>エラーが発生しました。</div>
  if (!data) return <div>データを読み込んでいます…</div>

  return (
    <div>
      <h1>家計簿アプリ</h1>
      <IncomeExpenseList data={data} />
    </div>
  );
};

export default Home;