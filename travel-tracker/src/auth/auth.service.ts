import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService
    ) { }
    // 处理新用户注册
    async register(registerDto: RegisterDto) {
        const { email, password } = registerDto;
        // 检查用户是否存在
        const existingUser = await this.prisma.user.findUnique({
            where: { email }
        })
        if (existingUser) {
            throw new ConflictException(
                '用户已存在！请尝试使用其他邮箱。'
            )
        }
        // 对密码进行哈希处理
        const hashedPassword = await bcrypt.hash(password, 10);
        // 创建新用户
        const newlyCreatedUser = await this.prisma.user.create({
            data: {
                email,
                password: hashedPassword,
            }
        })
        // 从返回对象中移除密码
        const { password: _, ...result } = newlyCreatedUser;
        return result;
    }

    // 用户登录
    async login(loginDto: LoginDto) {
        const { email, password } = loginDto;

        // 通过电子邮件查找当前用户，因为电子邮件是唯一属性。
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user) {
            throw new UnauthorizedException('凭据无效！请重试。');
        }
        // 验证密码
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('凭据无效！请重试。');
        }

        const token = this.jwtService.sign({ userId: user.id });

        const { password: _, ...result } = user;

        return { ...result, token };
    }
}
