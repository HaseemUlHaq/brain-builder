import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  BeforeInsert,
  OneToMany,
  ManyToOne,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import * as bcrypt from 'bcrypt';
import { Otp } from 'src/modules/otp/entities/otp.entity';
import { Organization } from 'src/modules/organization/entities/organization.entity';
import { Brain } from 'src/modules/brain/entities/brain.entity';
import { Source } from 'src/modules/source/entities/source.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  name?: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  providerId: string;

  @Column({ nullable: true })
  password?: string;

  @Column({ default: false })
  isVerified: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @OneToMany(() => Otp, (otp) => otp.user)
  otps: Otp[];

  @ManyToOne(() => Organization, (organization) => organization.users, {
    onDelete: 'CASCADE', // Optional: If an organization is deleted, the related users will be deleted as well
  })
  organization: Organization;

  @OneToMany(() => Brain, (brain) => brain.user, {
    onDelete: 'CASCADE',
  })
  brains: Brain[];

  @OneToMany(() => Source, (source) => source.user, {
    onDelete: 'CASCADE',
  })
  sources: Source[];

  @Column({ nullable: true })
  status: string;

  @Column({ type: 'json', nullable: true })
  meta: any;

  // Hook to set the UUID and hash the password before inserting
  @BeforeInsert()
  async setDefaults() {
    if (!this.id) {
      this.id = uuidv4();
    }
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 10); // Hash the password
    }
  }
}

export type UsersType = {
  name?: string;
  email: string;
  password?: string;
  isVerified?: boolean;
  providerId?: string;
};
