import { Injectable } from '@nestjs/common';

// 装饰器
// 您的应用程序的业务逻辑
@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Nest!';
  }
}
