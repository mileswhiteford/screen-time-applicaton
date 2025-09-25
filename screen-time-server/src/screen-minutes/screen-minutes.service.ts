import { Injectable, BadRequestException } from "@nestjs/common";
import { db } from "../db"
import { users } from "../db/schema/users.schema";
import { ScreenMinutesDto } from "./dto/screen-minutes.dto";
import { eq } from "drizzle-orm";


@Injectable()
export class ScreenMinutesService {
    async create(ScreenMinutesDto: ScreenMinutesDto) {
        const currentuser = await db.select({
            totalMinutes: users.totalMinutes,
            dailyMinutes: users.dailyMinutes,
            daysSubmitted: users.daysSubmitted,
            lastSubmissionDate: users.lastSubmissionDate,
            avgMinutes: users.avgMinutes
        }).from(users).where(eq(users.id, ScreenMinutesDto.userId))
        const current = currentuser[0]
        const usersDate = new Date().toLocaleDateString('en-CA', {timeZone: ScreenMinutesDto.timezone})

        if (!current) {
            throw new BadRequestException('user not found')
        }
        
        // Comment For Testing
        if (usersDate == current.lastSubmissionDate) {
            throw new BadRequestException('Already submitted today')
        }

        const total = current.totalMinutes + ScreenMinutesDto.minutes
        const numDays = current.daysSubmitted + 1
        const newAvg = Math.round(total/numDays)

        return await db.update(users).set({
            dailyMinutes: ScreenMinutesDto.minutes,
            totalMinutes: total,
            daysSubmitted: numDays,
            lastSubmissionDate: usersDate,
            avgMinutes: newAvg,
            updatedAt: new Date()
        }).where(eq(users.id, ScreenMinutesDto.userId))
    }
    async getUserStats(usersId: string) {
        const currentusers = await db.select({
            name: users.name,
            username: users.username,
            totalMinutes: users.totalMinutes,
            dailyMinutes: users.dailyMinutes,
            daysSubmitted: users.daysSubmitted,
            lastSubmissionDate: users.lastSubmissionDate,
            avgMinutes: users.avgMinutes
        }).from(users).where(eq(users.id, usersId))

        const current = currentusers[0]
        if (!current) {
            throw new BadRequestException('user not found')
        }

        return current
    }
}