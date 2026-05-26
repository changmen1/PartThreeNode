import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BlogModule } from './blog/blog.module';

// -> 根模块，负责导入所有其他模块

// 模块 -> 将相关的提供者（Providers）与控制器（Controllers）归集在一起

@Module({
  imports: [BlogModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
