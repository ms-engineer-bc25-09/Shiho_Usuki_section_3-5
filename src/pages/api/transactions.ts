// src/pages/api/transactions.ts
export default function handler(req, res) {
  const mockData = [
    { id: 1, date: '2023-09-01', type: 'income', category: 'Salary', amount: 3000, memo: 'September Salary' },
    { id: 2, date: '2023-09-05', type: 'expense', category: 'Food', amount: 50, memo: 'Lunch' },
    { id: 3, date: '2023-09-10', type: 'expense', category: 'Utilities', amount: 100, memo: 'Electric Bill' },
  ];

  res.status(200).json(mockData); // モックデータをJSON形式で返す
}