import path from "path";
import fs from "fs";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "posts");

//mdファイルのデータを取得する関数
export function getPostData() {
    const flieNames =fs.readdirSync(postsDirectory);
    const allPostsData = flieNames.map((fileName) => {
        const id = fileName.replace(/\.md$/, "");

        //マークダウンファイルの内容を文字列として取得する
        const fullPath = path.join(postsDirectory, fileName);
        const fileContents = fs.readFileSync(fullPath, "utf8");

        const matterResult = matter(fileContents);

        //idとデータを返す
        return{
            id,
            ...matterResult.data,
        };
    });
    return allPostsData;
}

//getStaticPathsで使用するための関数
export function getAllPostIds() {
    const fileNames = fs.readdirSync(postsDirectory);
    return fileNames.map((fileName) => {
        return{
            params:{
                id:fileName.replace(/\.md$/, ""),
            }
        }
    });
}

//idに基づいてブログ投稿データを取得する関数
export async function getPostsData(id) {
    const fullPath = path.join(postsDirectory, `${id}.md`);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const matterResult = matter(fileContents);

    const blogContent = await remark()
    .use(html)
    .process(matterResult.content);
    const blogContentHtml = blogContent.toString();

    return{
        id,
        blogContentHtml,
        ...matterResult.data,
    };
}