# Personal Portfolio Website

My final project for ADV101 (IT Elective 1). It is a multi-page personal portfolio built with Next.js and Tailwind CSS.

**Live site:** https://your-portfolio.vercel.app

## Description

The portfolio introduces me, shows my education and skills, lists my projects, and lets visitors send me a message. It works on mobile, tablet, and desktop.

## Features

- Home page with a hero section, avatar, typing effect, and call-to-action buttons
- About page with biography, education, skills, career goals, and a resume download
- Projects page with reusable project cards and a category filter
- Contact page with a controlled form, validation for empty fields and email format, and success or error messages
- Shared navbar and footer with an active-link highlight
- Dark and light theme toggle that remembers the visitor's choice
- Mobile hamburger menu
- Page titles and meta descriptions for SEO

## Tech Stack

- Next.js (App Router, JavaScript)
- React (useState, useEffect, useContext, useCallback, useMemo)
- Tailwind CSS
- Git and GitHub
- Vercel
- Visual Studio Code

## Project Structure

```
portfolio/
├── app/
│   ├── layout.js          (navbar, footer, theme provider)
│   ├── page.js            (Home)
│   ├── about/page.js
│   ├── projects/page.js
│   ├── contact/page.js
│   └── globals.css
├── components/            (one reusable component per file)
├── data/                  (profile, projects, skills, education, nav links)
├── public/                (avatar and resume)
└── package.json
```

## Setup and Run

1. Install Node.js and npm.
2. Clone the repository: `git clone https://github.com/ryancaubat/portfolio.git`
3. Go into the folder: `cd portfolio`
4. Install packages: `npm install`
5. Start the dev server: `npm run dev`
6. Open http://localhost:3000

## Screenshots

![Home page](screenshots/home.png)
![About page](screenshots/about.png)
![Projects page](screenshots/projects.png)
![Contact page](screenshots/contact.png)

## Author

Ryan James Caubat - BSIT student    
