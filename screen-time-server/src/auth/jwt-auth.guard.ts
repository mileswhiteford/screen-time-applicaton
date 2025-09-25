import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'

@Injectable()
export class JwtAuthGuard {
    constructor(private jwtService: JwtService) {}

    async validateRequest(authHeader: string) {
        if (!authHeader) {
            throw new UnauthorizedException('No token provided')
        }

        const token = authHeader.split(' ')[1]
        if (!token) {
            throw new UnauthorizedException('Invalid token format')
        }

        try {
            const decoded = this.jwtService.verify(token)
            return decoded.userId
        } catch (error) {
            throw new UnauthorizedException('Invalid token')
        }
    }
}