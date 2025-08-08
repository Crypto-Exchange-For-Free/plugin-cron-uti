import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Participants } from 'src/shared/database/gift_production/entities/Participants';
import { Repository } from 'typeorm';

@Injectable()
export class ParticipantService {
  constructor(
    @InjectRepository(Participants, 'giftConnection')
    private readonly participantsRepository: Repository<Participants>,
  ) {}

  async getParticipants() {
    return await this.participantsRepository.find();
  }
}
