import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { PrismaModule } from 'src/prisma/prisma.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';

@Module({
    // imports 数组：导入该模块运行所需的外部模块
    imports: [
        PrismaModule,   // 导入数据库模块
        PassportModule, // 导入 Passport 模块，它是 NestJS 处理认证的标准库
        // 异步注册 JwtModule，这样我们可以通过 ConfigService 动态读取环境变量
        JwtModule.registerAsync({
            imports: [ConfigModule], // 声明需要依赖 ConfigModule
            useFactory: async (configService: ConfigService) => ({
                // 从环境变量获取 JWT 密钥
                secret: configService.get<string>('JWT_SECRET') || 'JWT_SECRET',
                // 配置 Token 签名选项
                signOptions: {
                    expiresIn: '1h' // 设置 Token 有效期为 1 小时
                },
            }),
            inject: [ConfigService], // 注入 ConfigService 供 useFactory 使用
        }),
        ConfigModule, // 导入配置模块，用于读取 .env 文件
    ],

    // controllers 数组：定义该模块的路由控制器
    controllers: [AuthController],
    // providers 数组：定义该模块要实例化的提供者（服务或策略）
    // 注意：JwtStrategy 必须放在这里，Nest 才会将其实例化并激活验证逻辑
    providers: [AuthService, JwtStrategy],
    // exports 数组：如果其他模块（如 UserModule）需要使用这里的验证逻辑，则需导出
    exports: [JwtStrategy, PassportModule],
})
export class AuthModule { }