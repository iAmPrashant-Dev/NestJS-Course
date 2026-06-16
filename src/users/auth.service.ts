import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { UsersService } from "./users.service";
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(private userService: UsersService){}

    async signIn(email:string, password:string){
        const [user] = await this.userService.find(email);
        if(!user){
            throw new NotFoundException('User not Found')
        }
        const validPassword = await bcrypt.compare(password,user.password);
        if(!validPassword){
            throw new BadRequestException('Invalid Password')
        }
        return user;
    }

    async signUp(email:string, password:string){
        const existingUser = await this.userService.find(email);
        if(existingUser.length>0){
            throw new BadRequestException('User already exists');
        }

        const hashedPassword = await bcrypt.hash(password,10);
        
        const user = await this.userService.create({email,password:hashedPassword});
        return user;
    }
}