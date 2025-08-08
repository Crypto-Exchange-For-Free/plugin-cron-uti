import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { toNumber } from 'lodash';
import { Repository } from 'typeorm';
import { Articles } from 'src/shared/database/announcement_production/entities/Articles';

@Injectable()
export class AnnouncementService {
  constructor(
    @InjectRepository(Articles, 'announcementConnection')
    private readonly articlesRepository: Repository<Articles>,
  ) {}

  async getArticleById(id: string) {
    return this.articlesRepository.findOne({
      where: {
        id: toNumber(id),
      },
    });
  }
}
