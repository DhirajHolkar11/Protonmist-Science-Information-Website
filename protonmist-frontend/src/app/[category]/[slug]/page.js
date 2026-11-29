

import { client } from '../../../../sanity';
import { PortableText } from '@portabletext/react';
import { PortableTextComponents } from '../../../components/PortableTextComponents';
import { notFound } from 'next/navigation';
import '../../../styles/blogstandard-page.css';

// SEO metadata
export async function generateMetadata({ params }) {
  const { category, slug } = await params;

  const query = `
    *[_type == "topic" &&
      slug.current == $slug &&
      category == $category
    ][0] {
      title
    }
  `;

  const post = await client.fetch(query, { slug, category });

  if (!post) {
    return {
      title: 'Article Not Found | ProtonMist',
    };
  }

  const baseUrl = 'https://protonmist.com';

  return {
    title: `${post.title} | ProtonMist`,
    description: `Read more about ${post.title} on ProtonMist.`,
    alternates: {
      canonical: `${baseUrl}/${category}/${slug}`,
    },
  };
}

// Article page
export default async function BlogPostPage({ params }) {
  const { category, slug } = await params;

  const query = `
    *[_type == "topic" &&
      slug.current == $slug &&
      category == $category
    ][0] {
      title,
      intro,
      category,
      blogPostType,
      mainImage {
        asset->{
          _id,
          url
        }
      },
      content[] {
        ...,
        _type == "image" => {
          ...,
          asset->{
            _id,
            url
          }
        }
      }
    }
  `;

  const post = await client.fetch(query, { slug, category });

  // Show 404 if the article does not exist
  // or if its category does not match the URL.
  if (!post) {
    notFound();
  }

  return (
    <div className="blogstandard-container">
      <div className="blogstandard-title">{post.title}</div>

      <p className="blogstandard-intro">{post.intro}</p>

      <div className="blogstandard-content">
        <PortableText
          value={post.content}
          components={PortableTextComponents}
        />
      </div>
    </div>
  );
}
