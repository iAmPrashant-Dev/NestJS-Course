import { Exclude } from 'class-transformer';
import { Report } from 'src/reports/entities/report.entity';
import { AfterInsert, Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, AfterRemove, AfterUpdate, OneToMany } from 'typeorm'

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    email: string;

    @Column()
    @Exclude()
    password: string;

    @OneToMany(()=>Report, (report)=>report.user)
    reports: Report[]

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @AfterInsert()
    logThisInsert() {
        console.log('Just inserted', this.id)
    }

    @AfterRemove()
    logThisRemove() {
        console.log('Just removed', this.id)
    }

    @AfterUpdate()
    logThisUpdate() {
        console.log('Just updated', this.id)
    }
}
