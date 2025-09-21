import { Injectable, BadRequestException } from "@nestjs/common";
import { db } from "../db"
import { users } from "../db/schema/users.schema";
import { CreateScreenMinutesDto } from "./dto/create-screen-minutes.dto";
import { eq } from "drizzle-orm";


@Injectable()
export class ScreenMinutesService {
// Then update with calculated values + WHERE clause
    async create(createScreenMinutesDto: CreateScreenMinutesDto) {
        const currentuser = await db.select({
            totalMinutes: users.totalMinutes,
            dailyMinutes: users.dailyMinutes,
            daysSubmitted: users.daysSubmitted,
            lastSubmissionDate: users.lastSubmissionDate,
            avgMinutes: users.avgMinutes
        }).from(users).where(eq(users.id, createScreenMinutesDto.userId))
        const current = currentuser[0]
        const usersDate = new Date().toLocaleDateString('en-CA', {timeZone: createScreenMinutesDto.timezone})

        if (!current) {
            throw new BadRequestException('users not found')
        }
        // For Testing
        // if (usersDate == current.lastSubmissionDate) {
        //     throw new BadRequestException('Already submitted today')
        // }

        const total = current.totalMinutes + createScreenMinutesDto.minutes
        const numDays = current.daysSubmitted + 1
        const newAvg = Math.round(total/numDays)

        return await db.update(users).set({
            dailyMinutes: createScreenMinutesDto.minutes,
            totalMinutes: total,
            daysSubmitted: numDays,
            lastSubmissionDate: usersDate,
            avgMinutes: newAvg,
            updatedAt: new Date()
        }).where(eq(users.id, createScreenMinutesDto.userId))
    }
    async getUserStats(usersId: string) {
        const currentusers = await db.select({
            totalMinutes: users.totalMinutes,
            dailyMinutes: users.dailyMinutes,
            daysSubmitted: users.daysSubmitted,
            lastSubmissionDate: users.lastSubmissionDate,
            avgMinutes: users.avgMinutes
        }).from(users).where(eq(users.id, usersId))

        const current = currentusers[0]
        if (!current) {
            throw new BadRequestException('users not found')
        }

        return current
    }
}