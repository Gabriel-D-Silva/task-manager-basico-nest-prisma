import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from 'src/prisma/prisma.service';
export declare class TasksService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createTaskDto: CreateTaskDto): Promise<{
        title: string;
        description: string | null;
        completed: boolean;
        createdAt: Date;
        deadline: Date | null;
        id: number;
        userId: number;
    }>;
    findByUser(userId: number): Promise<{
        title: string;
        description: string | null;
        completed: boolean;
        createdAt: Date;
        deadline: Date | null;
        id: number;
        userId: number;
    }[]>;
    findOne(id: number): Promise<{
        title: string;
        description: string | null;
        completed: boolean;
        createdAt: Date;
        deadline: Date | null;
        id: number;
        userId: number;
    } | null>;
    update(id: number, updateTaskDto: UpdateTaskDto): Promise<{
        title: string;
        description: string | null;
        completed: boolean;
        createdAt: Date;
        deadline: Date | null;
        id: number;
        userId: number;
    }>;
    remove(id: number): Promise<{
        title: string;
        description: string | null;
        completed: boolean;
        createdAt: Date;
        deadline: Date | null;
        id: number;
        userId: number;
    }>;
}
