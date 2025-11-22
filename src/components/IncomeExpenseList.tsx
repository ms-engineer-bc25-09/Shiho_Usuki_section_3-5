import React from 'react';
import { IncomeExpense } from '../types/incomeExpense';

interface IncomeExpenseListProps {
  data: IncomeExpense[];
}

const IncomeExpenseList: React.FC<IncomeExpenseListProps> = ({ data }) => {
  // 合計計算などのロジックをここに追加

  return (
    <div>
      <h2>入出金履歴</h2>
      {/* 月別・カテゴリーごとのリスト表示 */}
      {/* 合計金額などの表示 */}
    </div>
  );
};

export default IncomeExpenseList;