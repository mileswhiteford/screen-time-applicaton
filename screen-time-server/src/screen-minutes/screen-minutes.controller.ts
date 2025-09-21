import { Body, Controller, Post, Param, Get } from "@nestjs/common";
import { ScreenMinutesService } from "./screen-minutes.service";
import { CreateScreenMinutesDto } from "./dto/create-screen-minutes.dto";

@Controller('screen-minutes')
export class ScreenMinutesController {
    constructor(private screenMinutesService: ScreenMinutesService) {}

    @Post('minutes')
    async create(@Body() createScreenMinutesDto: CreateScreenMinutesDto) {
        return await this.screenMinutesService.create(createScreenMinutesDto)
    }

    @Get('stats/:userId')
    async getStats(@Param('userId') userId: string) {
        return await this.screenMinutesService.getUserStats(userId)
    }
}