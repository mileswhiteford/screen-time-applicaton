import { Body, Controller, Post, Param, Get, Headers } from "@nestjs/common";
import { ScreenMinutesService } from "./screen-minutes.service";
import { ScreenMinutesDto } from "./dto/screen-minutes.dto";
import { JwtAuthGuard } from "src/auth/jwt-auth.guard";

@Controller('screen-minutes')
export class ScreenMinutesController {
    constructor(
        private screenMinutesService: ScreenMinutesService, 
        private jwtAuthGaurd: JwtAuthGuard
    ) {}

    @Post('minutes')
    async create(@Body() ScreenMinutesDto: ScreenMinutesDto, @Headers('Authorization') authHeader: string) {
        const userId = await this.jwtAuthGaurd.validateRequest(authHeader)
        return await this.screenMinutesService.create({...ScreenMinutesDto, userId: userId})
    }

    @Get('stats')
    async getStats(@Headers('Authorization') authHeader: string) {
        const userId = await this.jwtAuthGaurd.validateRequest(authHeader)
        return await this.screenMinutesService.getUserStats(userId)
    }
}