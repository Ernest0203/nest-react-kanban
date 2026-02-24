import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('users') // → создаст таблицу "users"
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string; // будет храниться хэш, не открытый пароль

  @Column()
  name: string;

  @CreateDateColumn()
  createdAt: Date;
}