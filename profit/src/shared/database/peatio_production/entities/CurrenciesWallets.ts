import { Column, Entity, Index } from "typeorm";

@Index(
  "index_currencies_wallets_on_currency_id_and_wallet_id",
  ["currencyId", "walletId"],
  { unique: true },
)
@Index("index_currencies_wallets_on_currency_id", ["currencyId"], {})
@Index("index_currencies_wallets_on_wallet_id", ["walletId"], {})
@Entity("currencies_wallets", { schema: "peatio_production" })
export class CurrenciesWallets {
  @Column("varchar", { name: "currency_id", nullable: true, length: 255 })
  currencyId: string | null;

  @Column("bigint", { name: "wallet_id", nullable: true })
  walletId: string | null;
}
