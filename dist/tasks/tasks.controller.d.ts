import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksController {
    private tasks;
    constructor(tasks: TasksService);
    create(dto: CreateTaskDto, req: any): Promise<import("./task.entity").Task>;
    findAll(req: any): Promise<import("./task.entity").Task[]>;
    findOne(id: string, req: any): Promise<import("./task.entity").Task>;
    update(id: string, dto: UpdateTaskDto, req: any): Promise<import("./task.entity").Task>;
    remove(id: string, req: any): Promise<{
        deleted: boolean;
    }>;
}
