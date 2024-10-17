import { User } from 'src/modules/users/entities/user.entity';
import { Document } from 'src/modules/document/entities/document.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  BeforeInsert,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

@Entity('sources')
export class Source {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  subtitle: string;

  @Column()
  author: string;

  @Column({ type: 'timestamp' })
  date: Date;

  @Column()
  description: string;

  @Column()
  type: string;

  @Column({ type: 'json', nullable: true })
  meta: any;

  @ManyToOne(() => User, (user) => user.sources, { onDelete: 'CASCADE' })
  user: User;

  @OneToMany(() => Document, (document) => document.source, {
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
