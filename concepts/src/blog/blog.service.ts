import { Injectable } from '@nestjs/common';

// 建议：在实际开发中，把这个接口放在单独的 .interface.ts 文件中
export interface Blog {
    id: number;
    blogTitle: string;
    blogUniqueKey: string;
}

@Injectable()
export class BlogService {
    // 扩充后的模拟数据
    private readonly blogs: Blog[] = [
        { id: 1, blogTitle: '倚天屠龙记', blogUniqueKey: '朝三暮四的张无忌' },
        { id: 2, blogTitle: '射雕英雄传', blogUniqueKey: '郭靖的成长之路' },
        { id: 3, blogTitle: '神雕侠侣', blogUniqueKey: '杨过与小龙女的绝恋' },
        { id: 4, blogTitle: '天龙八部', blogUniqueKey: '乔峰的英雄气概' },
        { id: 5, blogTitle: '笑傲江湖', blogUniqueKey: '令狐冲的剑意' },
        { id: 6, blogTitle: '鹿鼎记', blogUniqueKey: '韦小宝的市井智慧' },
        { id: 7, blogTitle: '雪山飞狐', blogUniqueKey: '胡斐的侠义之道' },
    ];

    findAll(): Blog[] {
        return this.blogs;
    };

    findById(id: number) {
        return this.blogs.find((blog) => blog.id === id);
    };

    findByUniqueKey(key: string) {
        return this.blogs.find((blog) => blog.blogUniqueKey === key);
    }
}