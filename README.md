# Recipe Finder

A recipe browsing app built with the **Next.js App Router**. Search by name or ingredient, filter by prep and cook time, and open a full recipe page with ingredients and step-by-step instructions.

![Next.js](https://img.shields.io/badge/Next.js_15-000?logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?logo=tailwindcss&logoColor=white)

## Features

- **Search** recipes by name or ingredient
- **Filters** for maximum prep time and maximum cook time, with a friendly empty state
- **Recipe detail pages** at `/recipe/[slug]`: overview, servings, timings, ingredients and instructions
- **Home, recipes and about** pages with a shared header and footer
- **Data-driven**: recipes come from a typed JSON data source, so it's easy to swap in an API later

## Routes

| Route | Page |
|---|---|
| `/` | Home with hero |
| `/recipes` | Recipe list with search and filters |
| `/recipe/[slug]` | Recipe detail |
| `/about` | About |

## Getting started

```bash
npm install
npm run dev
```
