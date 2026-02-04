import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Course } from './schema/course.schema';
import { Model } from 'mongoose';

@Injectable()
export class CoursesService {
  constructor(@InjectModel(Course.name) private courseModel: Model<Course>){}

  async create(createCourseDto: CreateCourseDto){
    return await this.courseModel.create({
      name: createCourseDto.name,
      description: createCourseDto.description,
      level: createCourseDto.level,
      price: createCourseDto.price
    })
  }

  async findAll() {
    return await this.courseModel.find();
  }

  async findOne(id: string) {
    return await this.courseModel.findOne({_id: id});
  }

  async update(id: string, updateCourseDto: UpdateCourseDto) {
    const updatedCourse = await this.courseModel.findOneAndUpdate({_id: id},{
      name: updateCourseDto.name,
      description: updateCourseDto.description,
      level: updateCourseDto.level,
      price: updateCourseDto.price
    },{
      new: true,
      runValidators: true
    })
    if (!updatedCourse) {
      throw new NotFoundException('Course not found');
    }
  return updatedCourse;
  }

  async remove(id: string) {
    const deletedCourse = await this.courseModel.findOneAndDelete({_id: id})
    if (!deletedCourse) {
      throw new NotFoundException('Course not found')
    }
    return { message: 'Course deleted successfully' };
  }
}
