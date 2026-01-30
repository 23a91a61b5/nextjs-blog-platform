import { getAllPosts } from '../../lib/posts';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Image from 'next/image';

// This function tells Next.js which pages to build at compile time
export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post: any) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getAllPosts().find((p: any) => p.slug === slug);

  if (!post) {
    return <div className="p-10 text-center">Post not found</div>;
  }

  return (
    <article data-testid="blog-post" className="max-w-3xl mx-auto p-10 prose dark:prose-invert">
      <h1 data-testid="post-title" className="text-5xl font-extrabold mb-4">
        {post.title}
      </h1>
      
      <div className="flex items-center text-gray-500 mb-8 gap-4">
        <span>By {post.author}</span>
        <span>•</span>
        <span data-testid="reading-time">{post.readingTime}</span>
      </div>

      <div data-testid="post-content" className="mt-8">
        <MDXRemote 
          source={post.content} 
          components={{
            img: (props: any) => (
              <Image
                {...props}
                data-testid="optimized-image"
                width={800}
                height={450}
                alt={props.alt || "Blog image"}
                className="rounded-lg"
              />
            ),
            pre: (props: any) => (
              <pre data-testid="code-block" {...props} />
            )
          }}
        />
      </div>
    </article>
  );
}