import { Module } from "@nestjs/common"
import { ScreenMinutesService } from "./screen-minutes.service"
import { ScreenMinutesController } from "./screen-minutes.controller"
import { AuthModule } from '../auth/auth.module'

@Module({
    imports: [AuthModule],
    providers: [ScreenMinutesService],
    controllers: [ScreenMinutesController]
})
export class ScreenMinutesModule {}