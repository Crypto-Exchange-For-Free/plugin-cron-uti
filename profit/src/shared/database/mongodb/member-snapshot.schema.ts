import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import * as mongoose from "mongoose";

export type MemberSnapshotDocument = HydratedDocument<MemberSnapshot>;

@Schema({
  collection: "member_snapshots", // Main collection for snapshots
  timestamps: true, // Automatically manage `createdAt` and `updatedAt`
})
export class MemberSnapshot {
  @Prop({ required: true, index: true })
  memberId: string; // Index for fast lookup of snapshots by Member

  @Prop({ required: true })
  uid: string; // Index for querying by currency

  @Prop({ required: true, type: mongoose.Schema.Types.String })
  email: string;

  @Prop({ required: true, type: mongoose.Schema.Types.Int32, index: true })
  level: number;

  @Prop({ required: true, type: mongoose.Schema.Types.String, index: true })
  role: string;

  @Prop({ required: true, type: mongoose.Schema.Types.String, index: true })
  group: string;

  @Prop({ required: true, type: mongoose.Schema.Types.String, index: true })
  state: string;

  @Prop({ required: true, index: true })
  createdAt: Date;

  @Prop({ required: true, index: true })
  updatedAt: Date;

  @Prop({ required: true, index: true }) // Index for time-based queries
  snapshotAt: Date;
}

export const MemberSnapshotSchema =
  SchemaFactory.createForClass(MemberSnapshot);

// Add compound indexes for optimized queries
MemberSnapshotSchema.index({ memberId: 1, currencyId: 1, snapshotAt: -1 }); // Compound index for Member-specific and time-based queries
MemberSnapshotSchema.index({ snapshotAt: 1 }); // Index for bulk time-based queries
