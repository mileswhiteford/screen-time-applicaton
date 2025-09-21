import { ScreenMinutesService } from "./screen-minutes.service";
import { CreateScreenMinutesDto } from "./dto/create-screen-minutes.dto";
export declare class ScreenMinutesController {
    private screenMinutesService;
    constructor(screenMinutesService: ScreenMinutesService);
    create(createScreenMinutesDto: CreateScreenMinutesDto): Promise<import("postgres").RowList<never[]>>;
    getStats(userId: string): Promise<{
        totalMinutes: number;
        dailyMinutes: number | null;
        daysSubmitted: number;
        lastSubmissionDate: string | null;
        avgMinutes: number;
    }>;
}
