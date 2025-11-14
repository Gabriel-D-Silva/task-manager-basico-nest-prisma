import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    create(createTaskDto: CreateTaskDto): Promise<{
        title: string;
        description: string | null;
        completed: boolean;
        createdAt: Date;
        deadline: Date | null;
        id: number;
        userId: number;
    }>;
    findByUser(userId: string): Promise<{
        title: string;
        description: string | null;
        completed: boolean;
        createdAt: Date;
        deadline: Date | null;
        id: number;
        userId: number;
    }[]>;
    findOne(id: string): Promise<{
        title: string;
        description: string | null;
        completed: boolean;
        createdAt: Date;
        deadline: Date | null;
        id: number;
        userId: number;
    } | null>;
    update(id: string, updateTaskDto: UpdateTaskDto): Promise<{
        title: string;
        description: string | null;
        completed: boolean;
        createdAt: Date;
        deadline: Date | null;
        id: number;
        userId: number;
    }>;
    remove(id: string): Promise<{
        title: string;
        description: string | null;
        completed: boolean;
        createdAt: Date;
        deadline: Date | null;
        id: number;
        userId: number;
    }>;
}
