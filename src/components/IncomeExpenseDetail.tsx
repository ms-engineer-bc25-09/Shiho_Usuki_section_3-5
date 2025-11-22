import React from 'react';
import { useRouter } from 'next/router';

const IncomeExpenseDetail: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  // IDに基づいて詳細データを取得するロジックを追加

  return (
    <div>
      <h2>詳細情報</h2>
      {/* 詳細情報の表示 */}
    </div>
  );
};

export default IncomeExpenseDetail;