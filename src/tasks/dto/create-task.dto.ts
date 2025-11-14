import { IsDateString, IsInt, isInt, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateTaskDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsOptional()
    description: string;

    @IsDateString()
    deadline: Date;

    @IsInt()
    userId: number;
}
