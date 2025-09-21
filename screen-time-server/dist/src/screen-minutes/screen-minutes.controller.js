"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScreenMinutesController = void 0;
const common_1 = require("@nestjs/common");
const screen_minutes_service_1 = require("./screen-minutes.service");
const create_screen_minutes_dto_1 = require("./dto/create-screen-minutes.dto");
let ScreenMinutesController = class ScreenMinutesController {
    screenMinutesService;
    constructor(screenMinutesService) {
        this.screenMinutesService = screenMinutesService;
    }
    async create(createScreenMinutesDto) {
        return await this.screenMinutesService.create(createScreenMinutesDto);
    }
    async getStats(userId) {
        return await this.screenMinutesService.getUserStats(userId);
    }
};
exports.ScreenMinutesController = ScreenMinutesController;
__decorate([
    (0, common_1.Post)('minutes'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_screen_minutes_dto_1.CreateScreenMinutesDto]),
    __metadata("design:returntype", Promise)
], ScreenMinutesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('stats/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ScreenMinutesController.prototype, "getStats", null);
exports.ScreenMinutesController = ScreenMinutesController = __decorate([
    (0, common_1.Controller)('screen-minutes'),
    __metadata("design:paramtypes", [screen_minutes_service_1.ScreenMinutesService])
], ScreenMinutesController);
//# sourceMappingURL=screen-minutes.controller.js.map