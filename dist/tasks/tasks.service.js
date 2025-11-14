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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let TasksService = class TasksService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createTaskDto) {
        const user = await this.prisma.user.findUnique({
            where: {
                id: createTaskDto.userId
            }
        });
        if (!user) {
            throw new common_1.HttpException("User with this id doesn't exists", common_1.HttpStatus.BAD_REQUEST);
        }
        const newTask = await this.prisma.task.create({
            data: {
                title: createTaskDto.title,
                description: createTaskDto.description,
                deadline: createTaskDto.deadline ? new Date(createTaskDto.deadline) : null,
                user: {
                    connect: { id: createTaskDto.userId }
                }
            }
        });
        return newTask;
    }
    ;
    async findByUser(userId) {
        return this.prisma.task.findMany({
            where: { userId },
        });
    }
    ;
    async findOne(id) {
        const task = await this.prisma.task.findUnique({
            where: { id }
        });
        return task;
    }
    ;
    async update(id, updateTaskDto) {
        const task = await this.prisma.task.findUnique({
            where: { id }
        });
        if (!task) {
            throw new common_1.HttpException('Task not found', common_1.HttpStatus.BAD_REQUEST);
        }
        ;
        const updateTask = await this.prisma.task.update({
            where: { id },
            data: { ...updateTaskDto }
        });
        return updateTask;
    }
    async remove(id) {
        const task = await this.prisma.task.findUnique({
            where: { id }
        });
        if (!task) {
            throw new common_1.HttpException('Task not found.', common_1.HttpStatus.NOT_FOUND);
        }
        ;
        const deleteTask = await this.prisma.task.delete({
            where: { id }
        });
        return deleteTask;
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TasksService);
//# sourceMappingURL=tasks.service.js.map