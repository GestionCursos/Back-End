import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { BetterAuthUser } from './better-auth-user.entity';

@Entity('account')
@Index('account_userId_idx', ['user'])
export class BetterAuthAccount {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text', name: 'accountId' })
  accountId: string;

  @Column({ type: 'text', name: 'providerId' })
  providerId: string;

  @Column({ type: 'text', name: 'accessToken', nullable: true })
  accessToken?: string;

  @Column({ type: 'text', name: 'refreshToken', nullable: true })
  refreshToken?: string;

  @Column({ type: 'text', name: 'idToken', nullable: true })
  idToken?: string;

  @Column({ type: 'timestamptz', name: 'accessTokenExpiresAt', nullable: true })
  accessTokenExpiresAt?: Date;

  @Column({ type: 'timestamptz', name: 'refreshTokenExpiresAt', nullable: true })
  refreshTokenExpiresAt?: Date;

  @Column({ type: 'text', nullable: true })
  scope?: string;

  @Column({ type: 'text', nullable: true })
  password?: string;

  @CreateDateColumn({ type: 'timestamptz', name: 'createdAt' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz', name: 'updatedAt' })
  updatedAt: Date;

  @ManyToOne(() => BetterAuthUser, (user) => user.accounts, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'userId' })
  user: BetterAuthUser;
}
