import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class InitSchema1700000000000 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        // users
        await queryRunner.createTable(new Table({
            name: 'users',
            columns: [
                { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                { name: 'email', type: 'varchar', length: '120', isUnique: true },
                { name: 'password', type: 'varchar', length: '120' },
                { name: 'createdAt', type: 'timestamp', default: 'now()' }
            ]
        }), true);

        // tasks
        await queryRunner.createTable(new Table({
            name: 'tasks',
            columns: [
                { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                { name: 'title', type: 'varchar', length: '200' },
                { name: 'description', type: 'text', isNullable: true },
                { name: 'done', type: 'boolean', default: false },
                { name: 'createdAt', type: 'timestamp', default: 'now()' },
                { name: 'updatedAt', type: 'timestamp', default: 'now()' },
                { name: 'userId', type: 'int' }
            ]
        }), true);

        await queryRunner.createForeignKey('tasks', new TableForeignKey({
            columnNames: ['userId'],
            referencedTableName: 'users',
            referencedColumnNames: ['id'],
            onDelete: 'CASCADE'
        }));
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('tasks');
        const fk = table?.foreignKeys.find(fk => fk.columnNames.indexOf('userId') !== -1);
        if (fk) {
            await queryRunner.dropForeignKey('tasks', fk);
        }
        await queryRunner.dropTable('tasks');
        await queryRunner.dropTable('users');
    }
}
