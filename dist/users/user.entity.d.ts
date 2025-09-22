import { Task } from '../tasks/task.entity';
export declare class User {
    id: number;
    email: string;
    password: string;
    createdAt: Date;
    tasks: Task[];
}
