import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { db } from '../db';
import { users } from '../db';
import { eq, or } from 'drizzle-orm';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService{
    constructor(private jwtService: JwtService) {}

    async register(registerDto: RegisterDto) {
        const hashedPassword = await bcrypt.hash(registerDto.password, 10)

        const newUser = await db.insert(users).values({
            email: registerDto.email,
            password: hashedPassword,
            name: registerDto.name,
            username: registerDto.username
        }).returning({
            id: users.id, 
            email: users.email
        })
        const user = newUser[0]

        const token = this.jwtService.sign({
            userId: user.id,
            userEmail: user.email
        })

        return {user, token}
    }
    async login(loginDto: LoginDto) {
        console.log("Loggin in...")

        const userDb = await db.select().from(users).where(or(
            eq(users.email, loginDto.identifier),
            eq(users.username, loginDto.identifier)
        ))

        const currentUser = userDb[0]
        console.log("current user: ", currentUser)

        if (!currentUser) {
            throw new UnauthorizedException('User not found')
        }
        
        const isValidPassword = await bcrypt.compare(loginDto.password, currentUser.password)
        console.log('validating password...')

        if (!isValidPassword) {
            throw new UnauthorizedException('Incorrect email or password')
        }

        console.log("password validated")
        
        const token = this.jwtService.sign({
            userId: currentUser.id,
            userEmail: currentUser.email
        })

        const user = {
            id: currentUser.id, 
            email: currentUser.email,
            firstName: currentUser.name,
            lastName: currentUser.username
        }
        return {user, token}
    }
}
