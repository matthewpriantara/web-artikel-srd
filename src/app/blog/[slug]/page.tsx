import { notFound } from "next/navigation";
import { articlesData } from "../../../libs/data";
import Image from "next/image";

const renderMarkdown = (text: string) => {
    const parseBold = (str: string) => {
        return str.split('**').map((part, i) => {
            if (i % 2 === 1) {
                return (
                    <strong key={i} className="font-bold text-gray-900">
                        {part}
                    </strong>
                );
            }
            return part;
        });
    };

    return text.split('\n').map((line, index) => {
        if (line.startsWith('## ')) {
            return (
                <h2 key={index} className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                    {parseBold(line.replace('## ', ''))}
                </h2>
            );
        }
        if (line.startsWith('### ')) {
            return (
                <h3 key={index} className="text-xl font-bold text-gray-800 mt-6 mb-3">
                    {parseBold(line.replace('### ', ''))}
                </h3>
            );
        }
        if (line.startsWith('- ')) {
            return (
                <li key={index} className="ml-6 list-disc text-gray-600 my-1">
                    {parseBold(line.replace('- ', ''))}
                </li>
            );
        }
        if (line.trim() === '') {
            return <div key={index} className="h-3"></div>;
        }
        return (
            <p key={index} className="text-gray-600 leading-relaxed my-3">
                {parseBold(line)}
            </p>
        );
    });
};

export default async function ArticleDetail({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const article = articlesData.find((a) => a.slug === slug);

    if (!article) {
        return notFound();
    }

    return (
        <div className="max-w-3xl mx-auto py-10 px-4">
            <h1 className="text-4xl font-extrabold mb-4">{article.title}</h1>
            <div className="flex gap-4 text-gray-500 text-sm mb-8">
                <span>{article.author}</span>
                <span>•</span>
                <span>{article.publishedAt}</span>
            </div>
            <div className="relative w-full h-80 mb-8 rounded-2xl overflow-hidden">
                <Image src={article.coverImage} alt={article.title} fill className="object-cover" />
            </div>
            <div className="prose lg:prose-xl max-w-none">
                {renderMarkdown(article.content)}
            </div>
        </div>
    );
}