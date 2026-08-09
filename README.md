# NodeStatic Project ⚡

A modern, simple static Node.js application template built with Express.js, featuring a responsive glassmorphism UI, client interactive components, and clean modular structure.

## 🚀 Features

- **Express 4 Server**: Serves static HTML/CSS/JS files cleanly and efficiently.
- **Modern UI & Design Tokens**: Dark mode theme with gradient highlights, CSS variables, glassmorphism cards, and Google Fonts.
- **Interactive JavaScript**: Real-time status ping, state counter widget, clipboard copy, and toast notification alerts.
- **Backend API Route**: `/api/status` endpoint to demonstrate full stack server integration.

## 📂 File Structure

```text
node test/
├── package.json         # Node.js dependencies & run scripts
├── server.js            # Express server configuration
├── .gitignore           # Ignored files (node_modules, logs)
├── README.md            # Documentation
└── public/
    ├── index.html       # Semantic HTML layout
    ├── style.css        # Vanilla CSS design tokens & animations
    └── script.js        # Dynamic front-end logic & API fetching
```

## 🛠️ Quickstart Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Server
```bash
npm start
```

### 3. Open in Browser
Visit **[http://localhost:3000](http://localhost:3000)** in your browser.

---

### Development Mode (Node 18+)
```bash
npm run dev
```
Runs the server with auto-restart on file modifications using native `--watch`.
