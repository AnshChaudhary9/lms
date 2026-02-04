import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ResgisterDto } from 'src/auth/dto/registerUser.dto';
import { User } from './schemas/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MongoServerError } from 'mongodb';
import { LoginDto } from 'src/auth/dto/loginUser.dto';
import bcrypt from 'bcrypt';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel: Model<User>) {}

    async createUser(resgisterUserDto: ResgisterDto){
        try {
            return await this.userModel.create({
                fname : resgisterUserDto.fname,
                lname : resgisterUserDto.lname,
                email : resgisterUserDto.email,
                password : resgisterUserDto.password,
        })
        } catch (error: unknown) {
            console.log(error)

            const err = error as {code?: number}

            const DUPLICATE_KEY_CODE = 11000
            if (err instanceof MongoServerError && err.code === DUPLICATE_KEY_CODE){
                const field = Object.keys(err.keyPattern)[0]
                const value = err.keyValue[field];
                throw new ConflictException(
                    field + ' ' + value + ' already exists'
                )
            }

            throw error
        }
    }

    async loginUser(loginUserDto: LoginDto){
            const user = await this.userModel.findOne({
            email : loginUserDto.email,
            })

            if(!user){
                throw new UnauthorizedException('This email id does not exists. Kindly register first.')
            }
            
            const isPasswordValid = await bcrypt.compare(
                loginUserDto.password,
                user.password
            )

            if(!isPasswordValid){
                throw new UnauthorizedException('Invalid credentials')
            }

            console.log(user)

            return {
                message: 'Login successful',
                _id: user._id,
                fname: user.fname,
                lname : user.lname,
                email : user.email,
                password : user.password,
            };
    }

    async getUserById(id: string){
        return await this.userModel.findOne({_id: id})
    }
}
