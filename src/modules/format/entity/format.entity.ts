import {BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn} from "typeorm";

@Entity('format')
export class FormatEntity extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Index()
    @Column({name: 'Full name'})
    fullName: string;

    @Index()
    @Column()
    city: string;

    @Index()
    @Column()
    phone: string;

    @Index()
    @Column()
    email: string;

    @Index()
    @Column()
    type: string;

    @Column()
    target: string;

}