"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const task_entity_1 = require("./task.entity");
let TasksService = class TasksService {
    constructor(repo) {
        this.repo = repo;
    }
    async create(userId, dto) {
        const task = this.repo.create({ ...dto, user: { id: userId } });
        return this.repo.save(task);
    }
    async findAll(userId) {
        return this.repo.find({ where: { user: { id: userId } }, order: { createdAt: 'DESC' } });
    }
    async findOne(userId, id) {
        const task = await this.repo.findOne({ where: { id }, relations: ['user'] });
        if (!task)
            throw new common_1.NotFoundException('Task not found');
        if (task.user.id !== userId)
            throw new common_1.ForbiddenException();
        return task;
    }
    async update(userId, id, dto) {
        const task = await this.findOne(userId, id);
        Object.assign(task, dto);
        return this.repo.save(task);
    }
    async remove(userId, id) {
        const task = await this.findOne(userId, id);
        await this.repo.remove(task);
        return { deleted: true };
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], TasksService);
//# sourceMappingURL=tasks.service.js.map