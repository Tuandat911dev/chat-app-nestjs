import { Controller, Get } from '@nestjs/common';
import { User, UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    getAllUsers(): User[] {
        return this.usersService.findAll();
    }
}
