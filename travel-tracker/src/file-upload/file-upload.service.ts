import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';
import * as fs from 'fs';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class FileUploadService {
    constructor(private prisma: PrismaService) {
        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
        })
    }

    async uploadFile(file) {
        try {
            const uploadResult = await this.uploadToCloudinary(file.path);
            const newlySavedFile = await this.prisma.file.create({
                data: {
                    filename: file.originalname,
                    publicId: uploadResult.public_id,
                    url: uploadResult.secure_url,
                },
            });
            fs.unlinkSync(file.path);
            return newlySavedFile;
        } catch (error) {
            //removing in case of any error -> this file from local folder
            if (file.path && fs.existsSync(file.path)) {
                fs.unlinkSync(file.path);
            }

            throw new InternalServerErrorException(
                'File upload failed! Please try again after some time',
            );
        }
    }

    private uploadToCloudinary(filePath: string): Promise<any> {
        return new Promise((resolve, reject) => {
            cloudinary.uploader.upload(filePath, (error, result) => {
                if (error) reject(error);
                resolve(result);
            });
        });
    }
}
