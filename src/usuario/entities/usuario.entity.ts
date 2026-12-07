import { Facultad } from 'src/facultad/entities/facultad.entity';
import { BetterAuthUser } from 'src/auth/entities/better-auth-user.entity';
import {
  Column,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryColumn,
} from 'typeorm';

@Entity('Personas')
export class Usuario {
  @PrimaryColumn('uuid', { name: 'auth_user_id' })
  authUserId: string;

  @OneToOne(() => BetterAuthUser, (user) => user.persona, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'auth_user_id', referencedColumnName: 'id' })
  authUser: BetterAuthUser;

  @Column({ name: 'nombres' })
  nombres: string;

  @Column()
  apellidos: string;

  @Column()
  correo: string;

  @Column()
  telefono: string;

  @Column()
  direccion: string;

  @Column()
  rol: string;

  @Column()
  estado: string;

  @Column()
  url_foto: string;
  @DeleteDateColumn({
    name: 'fecha_eliminacion',
    nullable: true,
    default: null,
  })
  fechaEliminacion?: Date;

  @ManyToOne(() => Facultad, (facultad) => facultad.id, { nullable: true })
  idCarrera: Facultad;
}
