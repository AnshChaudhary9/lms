import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { ResgisterDto } from './dto/registerUser.dto';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/loginUser.dto';

@Injectable()
export class AuthService {
    
    constructor(
        private readonly userService : UserService,
        private readonly jwtService: JwtService,
    ){}
    
    async registerUser(resgisterUserDto: ResgisterDto){

        const saltRounds = 10
        const hash = await bcrypt.hash(resgisterUserDto.password, saltRounds)

        console.log('register dto', resgisterUserDto)
        
        const user = await this.userService.createUser({
            ...resgisterUserDto,password: hash
        })

        // remove role admin from here, only for test
         const payload = {sub:user._id, username:user.fname, role: 'admin'}
        // const payload = {sub:user._id, username:user.fname}
        const token = await this.jwtService.signAsync(payload)
        console.log(token)

        return {accessToken: token}
    }

    async loginUser(loginUserDto: LoginDto){

        console.log('login dto', loginUserDto)
        
        const user = await this.userService.loginUser({...loginUserDto})

        const payload = {sub:user._id, username:user.fname}
        const token = await this.jwtService.signAsync(payload)
        console.log(token)

        return {accessToken: token}
    }
}  
