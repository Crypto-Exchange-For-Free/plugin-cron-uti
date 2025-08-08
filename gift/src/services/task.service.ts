import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Airdrop } from 'src/shared/database/gift_production/entities/Airdrop';
import { Task } from 'src/shared/database/gift_production/entities/Task';
import { Repository } from 'typeorm';

@Injectable()
export class AirdropTaskService {
  constructor(
    @InjectRepository(Task, 'giftConnection')
    private readonly taskRepository: Repository<Task>,
  ) {}

  async getAllTasks() {
    return await this.taskRepository.find();
  }
}
