import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

// 将模块设置为全局作用域
@Global()
@Module({
  // 在此模块中注册 Prisma 服务
  providers: [PrismaService],
  // 确保此 PrismaService 可供其他导入 PrismaModule 的模块使用
  exports: [PrismaService]
})
export class PrismaModule { }
