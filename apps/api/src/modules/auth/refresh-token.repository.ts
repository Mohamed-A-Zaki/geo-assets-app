import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { RefreshToken } from './entities/refresh-token.entity.js';

@Injectable()
export class RefreshTokenRepository {
  constructor(
    @InjectRepository(RefreshToken)
    private readonly repository: Repository<RefreshToken>,
  ) {}

  create(input: Partial<RefreshToken>): RefreshToken {
    return this.repository.create(input);
  }

  save(token: RefreshToken): Promise<RefreshToken> {
    return this.repository.save(token);
  }

  findById(id: string): Promise<RefreshToken | null> {
    return this.repository.findOne({ where: { id } });
  }

  findByHash(tokenHash: string): Promise<RefreshToken | null> {
    return this.repository.findOne({ where: { tokenHash } });
  }

  async revoke(id: string, at: Date): Promise<void> {
    await this.repository.update({ id }, { revokedAt: at });
  }

  async revokeFamily(familyId: string, at: Date): Promise<void> {
    await this.repository.update({ familyId }, { revokedAt: at });
  }

  async revokeAllForUser(userId: string, at: Date): Promise<void> {
    await this.repository.update({ userId, revokedAt: IsNull() }, { revokedAt: at });
  }
}
