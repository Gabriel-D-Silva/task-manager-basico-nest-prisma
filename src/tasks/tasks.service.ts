import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService){}

  async create(createTaskDto: CreateTaskDto) {

    const user = await this.prisma.user.findUnique({
      where: {
        id: createTaskDto.userId
      }
    })

    if (!user) {
      throw new HttpException("User with this id doesn't exists", HttpStatus.BAD_REQUEST)
    }

    const newTask = await this.prisma.task.create({
      data: {
        title: createTaskDto.title,
        description: createTaskDto.description,
        deadline: createTaskDto.deadline ? new Date(createTaskDto.deadline) : null,
        user: {
          connect: {id: createTaskDto.userId}
        }
      }
    });

    return newTask;
  };

  async findByUser(userId: number) {
    return this.prisma.task.findMany({
      where: { userId },
    });
  };

  async findOne(id: number) {
    const task = await this.prisma.task.findUnique({
      where: { id }
    });

    return task;
  };

  async update(id: number, updateTaskDto: UpdateTaskDto) {
    const task = await this.prisma.task.findUnique({
      where: {id}
    });

    if (!task) {
      throw new HttpException('Task not found', HttpStatus.BAD_REQUEST);
    };

    const updateTask = await this.prisma.task.update({
      where: { id },
      data: { ...updateTaskDto }
    });

    return updateTask;
  }

  async remove(id: number) {
    const task = await this.prisma.task.findUnique({
      where: { id }
    });

    if (!task) {
      throw new HttpException('Task not found.', HttpStatus.NOT_FOUND)
    };

    const deleteTask = await this.prisma.task.delete({
      where: { id }
    });

    return deleteTask;
  }
}
