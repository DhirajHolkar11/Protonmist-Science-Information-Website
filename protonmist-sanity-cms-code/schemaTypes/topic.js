

export default {
  name: 'topic',
  title: 'Topic',
  type: 'document',

  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Title',
      validation: (Rule) => Rule.required(),
    },

    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },

    {
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },

    {
      name: 'intro',
      title: 'Intro Text',
      type: 'text',
    },

    // MAIN CATEGORY
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      description: 'Select the main scientific subject of this article.',
      options: {
        list: [
          { title: 'Physics', value: 'physics' },
          { title: 'Biology', value: 'biology' },
          { title: 'Chemistry', value: 'chemistry' },
          { title: 'Astronomy', value: 'astronomy' },
          { title: 'Technology', value: 'technology' },
          { title: 'Mathematics', value: 'mathematics' },
          { title: 'Engineering', value: 'engineering' },
          { title: 'Internet', value: 'Internet' },
          { title: 'How It Works', value: 'How It Works' },
        ],
        layout: 'dropdown',
      },
      validation: (Rule) => Rule.required(),
    },

    // ARTICLE TYPE
    {
      name: 'blogPostType',
      title: 'Blog Post Type',
      type: 'string',
      description: 'Select what kind of article you are publishing.',
      options: {
        list: [
          { title: 'Explainer', value: 'explainer' },
          { title: 'Research News', value: 'research-news' },
        ],
        layout: 'dropdown',
      }
    },

    // FEATURED ARTICLE
    {
      name: 'featured',
      title: 'Featured Article',
      type: 'boolean',
      description:
        'Enable this to feature the article in its category homepage banner.',
      initialValue: false,
      options: {
        layout: 'checkbox',
      },
    },

    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
    },

    {
      name: 'content',
      type: 'array',
      title: 'Content',
      of: [
        {
          type: 'block',
        },
        {
          type: 'image',
          options: {
            hotspot: true,
          },
        },
        {
          type: 'object',
          name: 'listBlock',
          title: 'List',
          fields: [
            {
              name: 'items',
              type: 'array',
              of: [{ type: 'string' }],
              title: 'List Items',
            },
          ],
        },
        {
          type: 'object',
          name: 'videoBlock',
          title: 'Video',
          fields: [
            {
              name: 'videoUrl',
              type: 'url',
              title: 'Video URL',
            },
          ],
        },
      ],
    },

    {
      name: 'source',
      title: 'Source',
      type: 'text',
    },
  ],
};
