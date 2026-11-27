import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: 'Admin users' })
export class Users {
    @PrimaryGeneratedColumn('uuid', { comment: 'Id del usuario' })
    readonly user_id!: string
    @Index({ unique: true })
    @Column({ type: 'varchar', length: 30, comment: "Nombre de acceso" })
    user_name!: string
    @Column({ type: 'varchar', comment: "Contrase;a" })
    user_password!: string
} 