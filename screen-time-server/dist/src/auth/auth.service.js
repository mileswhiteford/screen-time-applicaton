"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
const db_1 = require("../db");
const db_2 = require("../db");
const drizzle_orm_1 = require("drizzle-orm");
let AuthService = class AuthService {
    jwtService;
    constructor(jwtService) {
        this.jwtService = jwtService;
    }
    async register(registerDto) {
        const hashedPassword = await bcrypt.hash(registerDto.password, 10);
        const newUser = await db_1.db.insert(db_2.users).values({
            email: registerDto.email,
            password: hashedPassword,
            name: registerDto.name,
            username: registerDto.username
        }).returning({
            id: db_2.users.id,
            email: db_2.users.email
        });
        const user = newUser[0];
        const token = this.jwtService.sign({
            userId: user.id,
            userEmail: user.email
        });
        return { user, token };
    }
    async login(loginDto) {
        console.log("Loggin in...");
        const userDb = await db_1.db.select().from(db_2.users).where((0, drizzle_orm_1.or)((0, drizzle_orm_1.eq)(db_2.users.email, loginDto.identifier), (0, drizzle_orm_1.eq)(db_2.users.username, loginDto.identifier)));
        const currentUser = userDb[0];
        console.log("current user: ", currentUser);
        if (!currentUser) {
            throw new common_1.UnauthorizedException('User not found');
        }
        const isValidPassword = await bcrypt.compare(loginDto.password, currentUser.password);
        console.log('validating password...');
        if (!isValidPassword) {
            throw new common_1.UnauthorizedException('Incorrect email or password');
        }
        console.log("password validated");
        const token = this.jwtService.sign({
            userId: currentUser.id,
            userEmail: currentUser.email
        });
        const user = {
            id: currentUser.id,
            email: currentUser.email,
            firstName: currentUser.name,
            lastName: currentUser.username
        };
        return { user, token };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map