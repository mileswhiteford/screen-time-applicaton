import { ScreenMinutesDto } from "./dto/screen-minutes.dto";
export declare class ScreenMinutesService {
    create(ScreenMinutesDto: ScreenMinutesDto): Promise<import("postgres").RowList<never[]>>;
    getUserStats(usersId: string): Promise<{
        name: string;
        username: string;
        totalMinutes: number;
        dailyMinutes: number | null;
        daysSubmitted: number;
        lastSubmissionDate: string | null;
        avgMinutes: number;
    }>;
}
