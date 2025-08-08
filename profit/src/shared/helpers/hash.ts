import * as crypto from "crypto";
import mongoose from "mongoose";

export function generateSnapshotHash(snapshot: {
  memberId: string;
  currencyId: string;
  balance: mongoose.Types.Decimal128;
  locked: mongoose.Types.Decimal128;
}): string {
  const data = `${snapshot.memberId}:${snapshot.currencyId}:${snapshot.balance.toString()}:${snapshot.locked.toString()}`;
  return crypto.createHash("sha256").update(data).digest("hex");
}
