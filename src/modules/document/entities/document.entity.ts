import { Brain } from 'src/modules/brain/entities/brain.entity';
import { Source } from 'src/modules/source/entities/source.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  BeforeInsert,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

@Entity('documents')
export class Document {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Brain, (brain) => brain.documents, { nullable: false })
  brain: Brain;

  @ManyToOne(() => Source, (source) => source.documents, { nullable: false })
  source: Source;

  @BeforeInsert()
  async setDefaults() {
    if (!this.id) {
      this.id = uuidv4();
    }
  }
}
