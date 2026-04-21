# 🛒 Amazon Clone (React + Vite + Tailwind CSS)

A responsive **Amazon Clone** built using **React.js (Vite)** and **Tailwind CSS**. This project replicates core Amazon UI features like product listing, search bar, cart UI, and responsive layout.

---
## 🧰 Tech Stack

* ⚛️ React.js (Vite)
* ⚡ Vite (Fast build tool)
* 🎨 Tailwind CSS
* 🔁 React Router DOM
* 🧠 Context API (State Management)

---

## ✨ Features

* Amazon-like homepage UI
* Search bar with category dropdown
* Add to Cart functionality
* Responsive design (mobile + desktop)
* Navbar with location, account, cart

---

## 📁 Folder Structure

```bash
amazon-clone/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── navbar/
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── vite.config.js
├── package.json
└── README.md
```

---

## ⚙️ Project Setup (Vite + React)

### 1. Create project

```bash
npm create vite@latest amazon-clone
```

### 2. Select options

* Framework: React
* Variant: JavaScript

### 3. Move into project

```bash
cd amazon-clone
```

### 4. Install dependencies

```bash
npm install
```

### 5. Start server

```bash
npm run dev
```

---

## 🎨 Tailwind CSS Installation (IMPORTANT)

### 1. Install Tailwind

```bash
npm install -D tailwindcss postcss autoprefixer
```

### 2. Generate config files

```bash
npx tailwindcss init -p
```

---

### 3. Configure `tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

---

### 4. Add Tailwind to CSS

In `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 📦 Build for Production

```bash
npm run build
```

---

## 🧠 What I Learned

* React component structure
* Vite fast development setup
* Tailwind utility-first styling
* Context API for cart management
* Responsive UI design

---

## 🚧 Future Improvements

* User authentication
* Payment gateway integration
* Backend (Node + Express)
* MongoDB database
* Wishlist feature

---

## 👨‍💻 Author

**Saurav Suman**

## 📄 License

This project is for educational purposes only and not affiliated with Amazon.

---

⭐ If you like this project, give it a star!
