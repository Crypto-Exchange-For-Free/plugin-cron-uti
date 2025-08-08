import { Accounts } from './Accounts';
import { Adjustments } from './Adjustments';
import { ArInternalMetadata } from './ArInternalMetadata';
import { Assets } from './Assets';
import { Beneficiaries } from './Beneficiaries';
import { Blockchains } from './Blockchains';
import { Currencies } from './Currencies';
import { CurrenciesLimitConfig } from './CurrenciesLimitConfig';
import { CurrenciesWallets } from './CurrenciesWallets';
import { Deposits } from './Deposits';
import { Engines } from './Engines';
import { Expenses } from './Expenses';
import { InternalTransfers } from './InternalTransfers';
import { Jobs } from './Jobs';
import { Liabilities } from './Liabilities';
import { Markets } from './Markets';
import { Members } from './Members';
import { OperationsAccounts } from './OperationsAccounts';
import { Orders } from './Orders';
import { PaymentAddresses } from './PaymentAddresses';
import { Refunds } from './Refunds';
import { Revenues } from './Revenues';
import { SchemaMigrations } from './SchemaMigrations';
import { StatsMemberPnl } from './StatsMemberPnl';
import { StatsMemberPnlIdx } from './StatsMemberPnlIdx';
import { Trades } from './Trades';
import { TradingFees } from './TradingFees';
import { Transactions } from './Transactions';
import { Transfers } from './Transfers';
import { Triggers } from './Triggers';
import { Wallets } from './Wallets';
import { WhitelistedSmartContracts } from './WhitelistedSmartContracts';
import { WithdrawLimits } from './WithdrawLimits';
import { Withdraws } from './Withdraws';

export const PeatioEntities = [
  Deposits,
  Withdraws,
  Trades,
  Orders,
  Markets,
  Currencies,
  Wallets,
  Transactions,
  PaymentAddresses,
  WithdrawLimits,
  WhitelistedSmartContracts,
  Triggers,
  Transfers,
  TradingFees,
  StatsMemberPnlIdx,
  StatsMemberPnl,
  SchemaMigrations,
  Revenues,
  Refunds,
  OperationsAccounts,
  Members,
  Liabilities,
  Jobs,
  InternalTransfers,
  Expenses,
  Engines,
  CurrenciesWallets,
  CurrenciesLimitConfig,
  Blockchains,
  Beneficiaries,
  Assets,
  ArInternalMetadata,
  Adjustments,
  Accounts,
];
