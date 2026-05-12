import { Injectable } from '@nestjs/common';
import { EngagementQueryDto } from './dto/engagement-query.dto';
import { CpmQueryDto } from './dto/cpm-query.dto';

@Injectable()
export class MetricsService {
  engagement(dto: EngagementQueryDto) {
    const { likes, comments, followers } = dto;
    return {
      rate: ((likes + comments) / followers) * 100,
    };
  }

  cpm(dto: CpmQueryDto) {
    const { cost, impressions } = dto;
    return {
      cpm: (cost / impressions) * 1000,
    };
  }
}
