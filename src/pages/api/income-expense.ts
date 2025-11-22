// pages/api/income-expense.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const mockData = [
    { id: 1, type: 'income', amount: 5000, category: '給与', date: '2023-01-01' },
    { id: 2, type: 'expense', amount: 2000, category: '飲食', date: '2023-01-02' },
    // 他のモックデータを追加
  ];

  res.status(200).json(mockData);
}