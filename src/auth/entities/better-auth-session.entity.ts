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

@Entity('session')
@Index('session_userId_idx', ['user'])
export class BetterAuthSession {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'timestamptz', name: 'expiresAt' })
  expiresAt: Date;

  @Column({ type: 'text', unique: true })
  token: string;

  @CreateDateColumn({ type: 'timestamptz', name: 'createdAt' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz', name: 'updatedAt' })
  updatedAt: Date;

  @Column({ type: 'text', name: 'ipAddress', nullable: true })
  ipAddress?: string;

  @Column({ type: 'text', name: 'userAgent', nullable: true })
  userAgent?: string;

  @ManyToOne(() => BetterAuthUser, (user) => user.sessions, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'userId' })
  user: BetterAuthUser;
}
