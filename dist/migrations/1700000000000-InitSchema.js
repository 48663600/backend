"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitSchema1700000000000 = void 0;
const typeorm_1 = require("typeorm");
class InitSchema1700000000000 {
    async up(queryRunner) {
        // users
        await queryRunner.createTable(new typeorm_1.Table({
            name: 'users',
            columns: [
                { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                { name: 'email', type: 'varchar', length: '120', isUnique: true },
                { name: 'password', type: 'varchar', length: '120' },
                { name: 'createdAt', type: 'timestamp', default: 'now()' }
            ]
        }), true);
        // tasks
        await queryRunner.createTable(new typeorm_1.Table({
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
        await queryRunner.createForeignKey('tasks', new typeorm_1.TableForeignKey({
            columnNames: ['userId'],
            referencedTableName: 'users',
            referencedColumnNames: ['id'],
            onDelete: 'CASCADE'
        }));
    }
    async down(queryRunner) {
        const table = await queryRunner.getTable('tasks');
        const fk = table === null || table === void 0 ? void 0 : table.foreignKeys.find(fk => fk.columnNames.indexOf('userId') !== -1);
        if (fk) {
            await queryRunner.dropForeignKey('tasks', fk);
        }
        await queryRunner.dropTable('tasks');
        await queryRunner.dropTable('users');
    }
}
exports.InitSchema1700000000000 = InitSchema1700000000000;
