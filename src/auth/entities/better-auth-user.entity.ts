import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { BetterAuthSession } from './better-auth-session.entity';
import { BetterAuthAccount } from './better-auth-account.entity';

@Entity('user')
export class BetterAuthUser {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text' })
  name: string;

  @Column({ type: 'text', unique: true })
  email: string;

  @Column({ name: 'emailVerified', type: 'boolean' })
  emailVerified: boolean;

  @Column({ type: 'text', nullable: true })
  image?: string;

  @CreateDateColumn({ type: 'timestamptz', name: 'createdAt' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz', name: 'updatedAt' })
  updatedAt: Date;

  @OneToMany(() => BetterAuthSession, (session) => session.user)
  sessions: BetterAuthSession[];

  @OneToMany(() => BetterAuthAccount, (account) => account.user)
  accounts: BetterAuthAccount[];
}
