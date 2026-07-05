import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import { SectionPlaceholder } from '../components/SectionPlaceholder';

export function FinancialAidPage() {
  return (
    <SectionPlaceholder
      icon={AccountBalanceWalletOutlinedIcon}
      title="Financial Aid"
      description="Tuition balances, aid packages, and payment history will show up here once the finance module is connected."
    />
  );
}
