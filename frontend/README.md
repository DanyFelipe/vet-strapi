# 💻 Vet Strapi - Frontend

The client-side application for the Vet Strapi healthcare management system. Developed with a focus on performance, scalability, and a premium user experience.

---

## 🚀 Key Technologies

- **React 19**: Utilizing the latest features for UI efficiency.
- **Next.js 16**: App Router, Server Components, and optimized routing.
- **Tailwind CSS 4**: Modern CSS-in-JS utility framework for rapid UI development.
- **Feature-Sliced Design (inspired)**: Architecture organized by business features (Pets, Auth, Appointments).

---

## 🛠️ Project Structure

The frontend follows a domain-driven directory structure:

- `app/`: Next.js routing and page layouts.
- `features/`: Independent business modules (Logic, Components, Hooks).
- `components/`: Generic, reusable UI components (Buttons, Modals, Inputs).
- `lib/`: Shared utilities, configurations, and core API services.
- `services/`: API integration and data fetching logic.

---

## ⚙️ Configuration

### Environment Variables

Create a `.env.local` file in northern folder:

```bash
NEXT_PUBLIC_API_URL=http://localhost:1337/api
```

---

## 📦 Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run lint`: Runs ESLint for code quality checks.

---

## 🔧 Architecture: "The Features Pattern"

We organize code by features to ensure isolation and maintainability. Each feature folder under `/features` typically contains:
- `components/`: Feature-specific UI.
- `hooks/`: Custom logic and state management.
- `services/`: API calls related to the feature.
- `types.ts`: Domain models.

