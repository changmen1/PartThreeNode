import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
    @IsEmail({}, { message: '请提供有效的电子邮件地址。' })
    email!: string;

    @IsString()
    @MinLength(6, { message: '密码长度必须至少为 6 个字符。' })
    password!: string;
}
