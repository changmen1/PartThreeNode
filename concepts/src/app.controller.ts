import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  // AppService 通过构造函数注入
  // 基于构造函数的依赖注入
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    // 使用注入的服务来获取 getHello 方法
    return this.appService.getHello();
  }
}
