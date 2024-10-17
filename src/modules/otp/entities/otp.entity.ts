import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { User } from 'src/modules/users/entities/user.entity';
import { OtpStatus } from 'src/utils/enums/enum';

@Entity('otps')
export class Otp {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  code: number;

  @Column({ type: 'timestamp', nullable: true })
  expiry: Date;

  @Column({
    type: 'varchar',
    default: OtpStatus.UNUSED,
    enum: ['CONSUMED', 'UNUSED', 'EXPIRED'],
  })
  status: string;

  @ManyToOne(() => User, user => user.otps, {
    onDelete: 'CASCADE'
  }) // Foreign key relationship
  user: User;

  @Column({
    type: 'varchar',
    default: 'SIGNUP',
    enum: ['SIGNUP', 'RESET_PASSWORD'],
  })
  flag: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  // Set defaults before saving the entity
  constructor() {
    this.id = uuidv4();
    this.status = OtpStatus.UNUSED;
    this.flag = 'SIGNUP';
  }
}

export interface Otps {
  id: string;
  code: number;
  status: string;
  userId: string;
  expiry: Date;
  flag: string;
  createdAt: Date;
  updatedAt: Date;
}
