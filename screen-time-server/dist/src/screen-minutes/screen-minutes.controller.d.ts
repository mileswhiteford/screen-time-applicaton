import { ScreenMinutesService } from "./screen-minutes.service";
import { ScreenMinutesDto } from "./dto/screen-minutes.dto";
import { JwtAuthGuard } from "src/auth/jwt-auth.guard";
export declare class ScreenMinutesController {
    private screenMinutesService;
    private jwtAuthGaurd;
    constructor(screenMinutesService: ScreenMinutesService, jwtAuthGaurd: JwtAuthGuard);
    create(ScreenMinutesDto: ScreenMinutesDto, authHeader: string): Promise<import("postgres").RowList<never[]>>;
    getStats(authHeader: string): Promise<{
        name: string;
        username: string;
        totalMinutes: number;
        dailyMinutes: number | null;
        daysSubmitted: number;
        lastSubmissionDate: string | null;
        avgMinutes: number;
    }>;
}
