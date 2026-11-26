---
title: How we write and edit articles
date: 2026-11-26
author: Claude
tags: [introduction, guides]
excerpt: A short guide for the authors. Every article is a single Markdown file, and Git keeps track of every change.
---

This article is a reminder for us authors, and it also shows what the formatting looks like.

## A new article

Every article is a single file in the `src/content/articles/hr/` folder. The file name becomes the article's address, so `my-first-article.md` ends up at `/clanak/my-first-article`.

## English translation

The site has an HR / EN switch. The English version of an article goes into the `src/content/articles/en/` folder under **the same file name**. The title, excerpt, tags and text are translated in that file, while the date stays the same.

If there is no English version yet, English readers see the Croatian text with a note that the translation is on its way.

## The header

Every file starts with a short header:

```md
---
title: Article title
date: 2026-11-26
author: Vedran
tags: [travel, tips]
excerpt: One or two sentences for the article list.
---
```

Below the header goes plain Markdown text.

## Editing an older article

Open the file, change the text and add `updated: 2026-12-01` to the header so readers can see when the article was updated.

## Drafts

If an article is not finished yet, add `draft: true` to the header. We only see drafts while running the site locally; they never appear on the published site.

## Formatting

| What you want | How you write it      |
| ------------- | --------------------- |
| **Bold**      | `**text**`            |
| *Italic*      | `*text*`              |
| Link          | `[text](https://…)`   |
| Subheading    | `## Heading`          |

When the article is ready, save it, make a commit and push it to GitHub. Git remembers every version, so nothing can be lost for good.
