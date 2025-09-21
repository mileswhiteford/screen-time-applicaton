import { CreateScreenMinutesDto } from "./dto/create-screen-minutes.dto";
export declare class ScreenMinutesService {
    create(createScreenMinutesDto: CreateScreenMinutesDto): Promise<import("postgres").RowList<never[]>>;
    getUserStats(usersId: string): Promise<{
        totalMinutes: number;
        dailyMinutes: number | null;
        daysSubmitted: number;
        lastSubmissionDate: string | null;
        avgMinutes: number;
    }>;
}
