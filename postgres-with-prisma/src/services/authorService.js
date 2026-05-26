const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require("@prisma/client");
// 1. 创建标准的 pg 连接池
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// 2. 创建适配器
const adapter = new PrismaPg(pool);

// 3. 将适配器传给 PrismaClient
const prisma = new PrismaClient({ adapter });

async function addAuthor(name) {
    try {
        const newlyCreatedAuthor = await prisma.author.create({
            data: {
                name,
            },
        });

        return newlyCreatedAuthor;
    } catch (e) {
        console.error(e);
        throw e;
    }
}

async function deleteAuthor(id) {
    try {
        const deletedAuthor = await prisma.author.delete({
            where: { id },
            include: { books: true },
        });

        return deletedAuthor;
    } catch (error) {
        throw new Error(error.message);
    }
}

module.exports = { addAuthor, deleteAuthor };
