"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScreenMinutesService = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("../db");
const users_schema_1 = require("../db/schema/users.schema");
const drizzle_orm_1 = require("drizzle-orm");
let ScreenMinutesService = class ScreenMinutesService {
    async create(ScreenMinutesDto) {
        const currentuser = await db_1.db.select({
            totalMinutes: users_schema_1.users.totalMinutes,
            dailyMinutes: users_schema_1.users.dailyMinutes,
            daysSubmitted: users_schema_1.users.daysSubmitted,
            lastSubmissionDate: users_schema_1.users.lastSubmissionDate,
            avgMinutes: users_schema_1.users.avgMinutes
        }).from(users_schema_1.users).where((0, drizzle_orm_1.eq)(users_schema_1.users.id, ScreenMinutesDto.userId));
        const current = currentuser[0];
        const usersDate = new Date().toLocaleDateString('en-CA', { timeZone: ScreenMinutesDto.timezone });
        if (!current) {
            throw new common_1.BadRequestException('user not found');
        }
        if (usersDate == current.lastSubmissionDate) {
            throw new common_1.BadRequestException('Already submitted today');
        }
        const total = current.totalMinutes + ScreenMinutesDto.minutes;
        const numDays = current.daysSubmitted + 1;
        const newAvg = Math.round(total / numDays);
        return await db_1.db.update(users_schema_1.users).set({
            dailyMinutes: ScreenMinutesDto.minutes,
            totalMinutes: total,
            daysSubmitted: numDays,
            lastSubmissionDate: usersDate,
            avgMinutes: newAvg,
            updatedAt: new Date()
        }).where((0, drizzle_orm_1.eq)(users_schema_1.users.id, ScreenMinutesDto.userId));
    }
    async getUserStats(usersId) {
        const currentusers = await db_1.db.select({
            name: users_schema_1.users.name,
            username: users_schema_1.users.username,
            totalMinutes: users_schema_1.users.totalMinutes,
            dailyMinutes: users_schema_1.users.dailyMinutes,
            daysSubmitted: users_schema_1.users.daysSubmitted,
            lastSubmissionDate: users_schema_1.users.lastSubmissionDate,
            avgMinutes: users_schema_1.users.avgMinutes
        }).from(users_schema_1.users).where((0, drizzle_orm_1.eq)(users_schema_1.users.id, usersId));
        const current = currentusers[0];
        if (!current) {
            throw new common_1.BadRequestException('user not found');
        }
        return current;
    }
};
exports.ScreenMinutesService = ScreenMinutesService;
exports.ScreenMinutesService = ScreenMinutesService = __decorate([
    (0, common_1.Injectable)()
], ScreenMinutesService);
//# sourceMappingURL=screen-minutes.service.js.map