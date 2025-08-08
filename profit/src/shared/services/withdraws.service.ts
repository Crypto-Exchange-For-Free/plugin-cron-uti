import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { Withdraws } from "../database/peatio_production/entities/Withdraws";

@Injectable()
export class WithdrawsService {
  constructor(
    @InjectRepository(Withdraws, "peatioConnection")
    private readonly withdrawsRepository: Repository<Withdraws>,
  ) {}

  async getWithdrawsFromId(id: string, limit: number = 50) {
    return this.withdrawsRepository
      .createQueryBuilder("withdraws")
      .where("withdraws.id > :id", { id })
      .limit(limit)
      .getMany();
  }

  async countWithdraws() {
    return this.withdrawsRepository.count();
  }
}
