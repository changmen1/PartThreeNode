import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * @Injectable() 装饰器将该类标记为一个可以由 Nest 依赖注入(DI)系统管理的提供者。
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    /**
     * JwtAuthGuard 继承自 @nestjs/passport 提供的 AuthGuard。
     * 'jwt' 这个字符串对应的是你在项目中定义的 Passport 策略的名称（通常是 JwtStrategy）。
     * * 当这个守卫被应用到路由上时：
     * 1. 它会自动提取请求头中的 Authorization: Bearer <token>。
     * 2. 调用配置好的 JwtStrategy 进行身份验证。
     * 3. 如果验证通过，会将用户信息（payload）注入到 Request 对象中（req.user）。
     * 4. 如果验证失败（Token无效或过期），则会自动抛出 401 Unauthorized 异常。54
     */
}