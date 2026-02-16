# ⚙️ Vet Strapi - Backend (API)

A powerful Headless CMS backend built with **Strapi 5**. This service manages the core data, authentication, and business logic for the Vet Strapi ecosystem.

---

## 🛠️ Project Stack

- **Strapi 5**: The leading open-source Headless CMS.
- **SQLite**: Default database for development efficiency.
- **TypeScript**: Ensuring type safety across the API layer.

---

## 📦 Content Models

The API exposes the following primary content types:

- **Pet**: Profiles for animals, including relationship to owners and medical status.
- **Appointment**: Scheduling system for veterinary visits.
- **Home**: Dynamic content management for the frontend landing page.
- **Users**: Integrated authentication and permission management.

---

## 🚦 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Build the admin panel
npm run build

# Start in development mode
npm run develop
```

*The admin dashboard will be available at [http://localhost:1337/admin](http://localhost:1337/admin)*

---

## 📚 API References

- **Base URL**: `http://localhost:1337/api`
- **Documentation**: Strapi uses the `/documentation` plugin for Swagger integration (if enabled).

### Common Endpoints
- `GET /pets`: List all pets.
- `POST /appointments/create`: Custom endpoint for booking appointments.
- `GET /home?populate=*`: Fetch full homepage data.

---

## 🏗️ Configuration

This project uses standard Strapi configurations located in `./config`.
The `./src/api` directory contains the custom controllers, services, and routes for our specific business logic.

