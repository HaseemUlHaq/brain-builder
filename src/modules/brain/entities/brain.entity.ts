import { User } from 'src/modules/users/entities/user.entity';
import { Document } from 'src/modules/document/entities/document.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  BeforeInsert,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

@Entity('brains')
export class Brain {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.brains, { onDelete: 'CASCADE' })
  user: User;

  @Column()
  name: string;

  @Column()
  status: string;

  @OneToMany(() => Document, (document) => document.brain, {
    onDelete: 'CASCADE',
  })
  documents: Document[];

  @BeforeInsert()
  async setDefaults() {
    if (!this.id) {
      this.id = uuidv4();
    }
  }
}
