# Blog App

A modern blog application built with Next.js that allows users to browse, read, and manage blog posts.

## 🚀 Features

- View all blog posts
- Read individual blog details
- Create new blog posts
- Edit existing blog posts
- Delete blog posts
- Responsive UI
- Mock REST API using JSON Server

## 🛠️ Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- JSON Server

## 📂 Project Structure

```
├── src
│   ├── app
│   │   ├── blog
│   │   │   ├── [id]
│   │   │   │   ├── edit
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   └── new
│   │   │       └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components
│   │   ├── Navbar.tsx
│   │   ├── PostCard.tsx
│   │   ├── PostForm.tsx
│   │   ├── ReduxProvider.tsx
│   │   └── SearchAndFilter.tsx
│   ├── lib
│   │   └── api.ts
│   ├── store
│   │   ├── slices
│   │   │   └── postsSlice.ts
│   │   ├── hooks.ts
│   │   ├── selectors.ts
│   │   └── store.ts
│   └── types
│       └── types.ts
├── .gitignore
├── README.md
├── db.json
├── next-env.d.ts
├── next.config.js
├── package-lock.json
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/Anugrah2303/blog_app.git
cd blog-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:3000
```

## 🗄️ Start JSON Server

If JSON Server is not started automatically:

```bash
npx json-server --watch db.json --port 3001
```

API Endpoint:

```
http://localhost:3001/posts
```

## 📜 Available Scripts

```bash
npm run dev      # Start Next.js and JSON Server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```


## 🔮 Future Improvements

- User Authentication
- Categories & Tags
- Search Functionality
- Comments System
- Rich Text Editor
- Pagination

## 👨‍💻 Author

Anugrah Rakholiya

GitHub: https://github.com/Anugrah2303/blog_app

Explanation Video: https://drive.google.com/file/d/1r8WEaNsDMX9OUlnaELh921yvdOwkzqez/view?usp=drive_link

## 📄 License

This project is licensed under the MIT License.
