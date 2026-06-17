import { Max, Min } from 'class-validator';
import { User } from 'src/users/entities/user.entity';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm'

@Entity()
export class Report {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    @Min(0)
    @Max(1000000)
    price: number;

    @Column()
    make: string;

    @Column()
    model:string;

    @Column()
    @Min(1930)
    @Max(2050)
    year: number;

    @Column()
    @Min(0)
    @Max(1000000)
    mileage: number;

    @Column()
    lng: number;

    @Column()
    lat: number;

    @ManyToOne(()=>User, (user)=>user.reports)
    user: User;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
