import type { MicroCMSQueries, MicroCMSListContent } from "microcms-js-sdk";
import { createClient } from "microcms-js-sdk";

const client = createClient({
    serviceDomain: import.meta.env.MICROCMS_SERVICE_DOMAIN,
    apiKey: import.meta.env.MICROCMS_API_KEY
});

// 型を定義
export type Blog = {
    title: string;
    content: string;
    eyecatch: {
        url: string;
        height: number;
        width: number;
    },
    category: {
        name: string;
    } & MicroCMSListContent
} & MicroCMSListContent

export type Category = {
    name: string;
} & MicroCMSListContent

// カテゴリーの取得
export const getCategories = async () => {
    return await client.getList<Category>({
        endpoint: "categories"
    });
}

// 一覧の取得
export const getPosts = async (queries?: MicroCMSQueries) => {
    return await client.getList<Blog>({
        endpoint: "posts",
        queries
    });
}

// 個別ページの取得
export const getPost = async (contentId: string) => {
    return await client.getListDetail<Blog>({
        endpoint: "posts",
        contentId
    });
}

// 日付の加工
export const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}
