import { Test } from "@nestjs/testing"
import { AuthService } from "./auth.service"
import { UsersService } from "./users.service"
import { User } from "./entities/user.entity"
import { BadRequestException, NotFoundException } from "@nestjs/common"

describe('AuthService', ()=>{
    let service: AuthService;
    let fakeUserService: Partial<UsersService>
    let users: User[];

    beforeEach(async ()=>{
        users=[];
        fakeUserService = {
            find:(email)=>Promise.resolve(users.filter(user => user.email === email)),
            create:({email, password}:{email:string, password:string})=>{
                const user = {
                    id: Math.floor(Math.random()*999),
                    email,
                    password
                } as User;
                users.push(user);
                return Promise.resolve(user);
            }
        }

        const module = await Test.createTestingModule({
            providers:[
                AuthService,
                {
                    provide: UsersService,
                    useValue: fakeUserService
                }
            ]
        }).compile()

        service = module.get<AuthService>(AuthService);
    })

    it('can create instance of auth module', async ()=>{
        expect(service).toBeDefined();
    })

    it('creates a new user with hashed password', async ()=>{
        const user = await service.signUp('abc123@gmail.com','password');
        expect(user.password).not.toBe('password');
    })

    it('throws an error if user signs up with email that is already in use', async ()=>{
        fakeUserService.find = ()=>Promise.resolve([{id:1, email:'abc123@gmail.com', password:'password'} as User]);
        await expect(service.signUp('abc123@gmail.com', 'password')).rejects.toThrow(BadRequestException)
    })

    it('throws if signin is called with an unused email', async ()=>{
        await expect(service.signIn('abc123@gmail.com', 'password')).rejects.toThrow(NotFoundException)
    })

    it('throws if an invalid password is provided', async () => {
        await service.signUp('abc@gmail.com', 'password');
        await expect(service.signIn('abc@gmail.com', 'wrongpassword')).rejects.toThrow(BadRequestException);
    });
})
