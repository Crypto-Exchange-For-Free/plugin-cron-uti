import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { Deposits } from "../database/peatio_production/entities/Deposits";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class DepositsService {
  constructor(
    @InjectRepository(Deposits, "peatioConnection")
    private readonly depositsRepository: Repository<Deposits>,
  ) {}

  async getDepositsFromId(id: string, limit: number = 50) {
    return this.depositsRepository
      .createQueryBuilder("deposits")
      .where("deposits.id > :id", { id })
      .limit(limit)
      .getMany();
  }

  async countDeposits() {
    return this.depositsRepository.count();
  }
}
