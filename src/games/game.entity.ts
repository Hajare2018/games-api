import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  Unique,
} from "typeorm";

@Entity({ name: "games" })
@Unique(["title", "platform"])
export class Game {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 500 })
  @Index()
  title: string;

  @Column({ length: 100 })
  @Index()
  platform: string;

  @Column({ type: "int" })
  @Index()
  score: number;

  @Column({ length: 100 })
  @Index()
  genre: string;

  @Column({ type: "bool", default: false })
  @Index()
  editors_choice: boolean;

  @CreateDateColumn({ type: "timestamp" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamp" })
  updatedAt: Date;
}
