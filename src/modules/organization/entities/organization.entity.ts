import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  BeforeInsert,
  OneToMany,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import * as bcrypt from 'bcrypt';
import { User } from 'src/modules/users/entities/user.entity';

@Entity('organizations')
export class Organization {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  name?: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  plan: string;

  @Column({ nullable: true })
  status: string;

  @OneToMany(() => User, (user) => user.organization)
  users: User[];

  @Column({ type: 'json', nullable: true })
  meta: any;

  // Hook to set the UUID and hash the password before inserting
  @BeforeInsert()
  async setDefaults() {
    if (!this.id) {
      this.id = uuidv4();
    }
  }
}
