import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import * as mongoose from "mongoose";

export type AccountSnapshotDocument = HydratedDocument<AccountSnapshot>;

@Schema({
  collection: "account_snapshots", // Main collection for snapshots
  timestamps: true, // Automatically manage `createdAt` and `updatedAt`
})
export class AccountSnapshot {
  @Prop({ required: true, index: true })
  memberId: string; // Index for fast lookup of snapshots by account

  @Prop({ required: true, index: true })
  currencyId: string; // Index for querying by currency

  @Prop({ required: true, type: mongoose.Schema.Types.Decimal128 }) // High precision for financial data
  balance: mongoose.Types.Decimal128;

  @Prop({ required: true, type: mongoose.Schema.Types.Decimal128 }) // High precision for locked funds
  locked: mongoose.Types.Decimal128;

  @Prop({ required: true, index: true }) // Index for time-based queries
  snapshotAt: Date;

  @Prop({ type: String, default: null }) // Optional field for additional metadata
  metadata?: string;

  // Add hash for change detection
  @Prop({ required: true })
  hash: string; // e.g., a hash or checksum of the snapshot data
}

export const AccountSnapshotSchema =
  SchemaFactory.createForClass(AccountSnapshot);

// Add compound indexes for optimized queries
AccountSnapshotSchema.index({ memberId: 1, currencyId: 1, snapshotAt: -1 }); // Compound index for account-specific and time-based queries
AccountSnapshotSchema.index({ snapshotAt: 1 }); // Index for bulk time-based queries
