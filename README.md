# 🐾 Vet Strapi - Healthcare Management System

A robust and scalable veterinary management system designed to streamline pet care, appointments, and medical tracking. Built with a modern tech stack featuring **Next.js 16** for the frontend and **Strapi 5** for a powerful headless CMS backend.

---

## 🏗️ Architecture Overview

This project follows a monorepo-style structure separating the frontend and backend concerns:

- **`/frontend`**: Next.js application with a feature-based architecture.
- **`/backend`**: Strapi 5 CMS providing a RESTful API and administrative dashboard.

### Tech Stack

| Component | Technology |
| :--- | :--- |
| **Frontend** | React 19, Next.js 16 (App Router), Tailwind CSS 4, Lucide React |
| **Backend** | Strapi 5, Node.js, SQLite (Development) |
| **Language** | TypeScript (Strict Mode) |

---

## 🚦 Getting Started

### Prerequisites

- **Node.js**: `^20.0.0` or higher
- **npm**: `^10.0.0` or higher

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/vet-strapi.git
   cd vet-strapi
   ```

2. **Setup Backend:**
   ```bash
   cd backend
   npm install
   npm run develop
   ```
   *The Strapi admin will be available at [http://localhost:1337/admin](http://localhost:1337/admin)*

3. **Setup Frontend:**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
   *The application will be running at [http://localhost:3000](http://localhost:3000)*

---

## ✨ Features

- **🐾 Pet Management**: Full CRUD for pet profiles, including breed, age, and medical history.
- **📅 Appointment Scheduling**: Book and manage veterinary visits with a specialized calendar view.
- **🔐 Secure Auth**: Role-based access control and user authentication via Strapi.
- **🎨 Modern UI**: Clean, responsive, and accessible interface built with Tailwind 4.

---

## 🛠️ Development

### Recommended VS Code Extensions
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)
- [Strapi](https://marketplace.visualstudio.com/items?itemName=strapi.strapi)

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
