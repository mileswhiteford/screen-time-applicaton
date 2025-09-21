import { Module } from "@nestjs/common";
import { ScreenMinutesService } from "./screen-minutes.service";
import { ScreenMinutesController } from "./screen-minutes.controller";

@Module({
    imports: [],
    providers: [ScreenMinutesService],
    controllers: [ScreenMinutesController]
})
export class ScreenMinutesModule {}