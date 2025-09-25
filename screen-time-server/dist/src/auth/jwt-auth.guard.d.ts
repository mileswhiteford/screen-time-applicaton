import { JwtService } from '@nestjs/jwt';
export declare class JwtAuthGuard {
    private jwtService;
    constructor(jwtService: JwtService);
    validateRequest(authHeader: string): Promise<any>;
}
