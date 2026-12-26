# dujanahportfolio

My personal site. It uses Jekyll, which GitHub Pages runs for you, so there's nothing to install.

## Put it online
This site lives at https://dujanah.github.io/dujanahportfolio (the `dujanahportfolio` repository), so links on old resumes keep working.
1. Replace everything in the repository with the files in this folder, keeping the folders as they are.
2. Add a square photo named `me.jpg` next to `index.html`.
3. In **Settings → Pages**, set Source to **Deploy from a branch**, your main branch, folder `/ (root)`.
4. After a minute or two, check the site.

## Write an article
**Easiest:** go to `/write.html` on your site (bookmark it), type a title and press **Open in GitHub**. Write the article, then press **Commit changes**.

**By hand:** in the repository open `_posts`, choose **Add file → Create new file**, and name it with the date first, like `2026-12-20-my-first-article.md`. Start the file with:

```
---
title: "My first article"
description: "One line shown in the article list (optional)"
---
```

Then write the article underneath in Markdown. `_drafts/example-article.md` shows the formatting. Files in `_drafts` are never published.

**Pictures:** upload them to `assets/images` (**Add file → Upload files**), then add `![what it shows]({{ site.baseurl }}/assets/images/file-name.jpg)` in your article. The Write page's cheat sheet shows the exact line.

**Edit or delete:** open the file in `_posts`, then use the pencil icon to edit or the trash icon to delete.

Your articles show up at `/articles/`, and the three newest also appear on the home page. The "Writing" section on the home page stays hidden until you publish your first article.

## Motion and small interactions
These live in `assets/js/site.js`, with the styles at the bottom of `assets/css/style.css`. They turn off for visitors whose device asks for less motion.

**Skills:** in `index.html`, `data-used="cibc labs"` on a skill makes it clickable and lists where you used it. The names are the `id`s of your jobs and projects: `cibc`, `mathnasium`, `monitower`, `superset`, `labs`, `sysmon`, `ticktock`. Leave `data-used` off and the skill is plain text.
