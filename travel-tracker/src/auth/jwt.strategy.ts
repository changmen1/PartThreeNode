import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

// @Injectable() 装饰器将该类标记为可以由 Nest 依赖注入容器管理的提供者
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    // 调用父类 PassportStrategy 的构造函数进行初始化配置
    super({
      // 指定如何从请求中提取 JWT：这里配置为从 HTTP 标头的 Authorization: Bearer <token> 中提取
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),

      // 是否忽略过期时间：设置为 false 表示如果 Token 过期，验证将失败（抛出 401 错误）
      ignoreExpiration: false,

      // 用于验证 Token 签名的密钥：优先从环境变量中读取 JWT_SECRET，若不存在则使用默认值
      secretOrKey: configService.get<string>('JWT_SECRET') || 'JWT_SECRET',
    });
  }

  /**
   * 验证回调函数：当 JWT 签名有效且未过期时，Passport 会自动调用此方法
   * @param payload 解密后的 JWT 载荷内容（通常包含 userId, username 等）
   * @returns 返回的对象会被挂载到请求对象上，即 request.user
   */
  async validate(payload: any) {
    // 在这里你可以根据 payload.userId 去数据库查询完整的用户信息
    // 目前直接返回对象，Nest 会将其赋值给 req.user
    return { userId: payload.userId };
  }
}