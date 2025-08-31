# E-Bike Rental System – Client Application

A modern **React + TypeScript** web application for managing e-bike rentals. Built with **Vite** and **TailwindCSS**, it supports real-time ride tracking, payments, reviews, and station management.

---

## 🚀 Quick Start

```bash
# Install dependencies
yarn

# Start development server
yarn dev

# Build for production
yarn build

# Preview production build
yarn preview
```

---

## 🖼 Web App Screenshots

### Home Page

![Home Page](https://res.cloudinary.com/dqcyqk2d1/image/upload/v1756625701/Screenshot_From_2025-08-31_12-55-43_rv5vyv.png)

### Other Web Screens

![Web Screen 1](https://res.cloudinary.com/dqcyqk2d1/image/upload/v1756625705/Screenshot_From_2025-08-31_12-57-09_winpd1.png)
![Web Screen 2](https://res.cloudinary.com/dqcyqk2d1/image/upload/v1756625708/Screenshot_From_2025-08-31_13-02-41_abyi4n.png)
![Web Screen 3](https://res.cloudinary.com/dqcyqk2d1/image/upload/v1756625709/Screenshot_From_2025-08-31_13-01-08_hpw5dy.png)
![Web Screen 4](https://res.cloudinary.com/dqcyqk2d1/image/upload/v1756625709/Screenshot_From_2025-08-31_13-02-14_is5meu.png)
![Web Screen 5](https://res.cloudinary.com/dqcyqk2d1/image/upload/v1756625711/Screenshot_From_2025-08-31_13-02-52_xkwix9.png)

## 📱 Mobile Responsive Screenshots

<div style="text-align:center;">

<img src="https://res.cloudinary.com/dqcyqk2d1/image/upload/v1756626042/Screenshot_From_2025-08-31_13-08-28_p8ktwf.png" alt="Mobile Screen 1" width="300"/>
<br/>
<img src="https://res.cloudinary.com/dqcyqk2d1/image/upload/v1756626043/Screenshot_From_2025-08-31_13-08-51_yrimv6.png" alt="Mobile Screen 2" width="300"/>
<br/>
<img src="https://res.cloudinary.com/dqcyqk2d1/image/upload/v1756626044/Screenshot_From_2025-08-31_13-08-59_inzgqa.png" alt="Mobile Screen 3" width="300"/>
<br/>
<img src="https://res.cloudinary.com/dqcyqk2d1/image/upload/v1756626045/Screenshot_From_2025-08-31_13-09-45_kwhnuj.png" alt="Mobile Screen 4" width="300"/>

</div>


## 📂 Project Structure

```
src/
├── api/                    # API integration
│   ├── api.ts              # Base API configuration
│   ├── services.ts         # Service definitions
│   └── services/           # Service-specific APIs (bike, user, review, payment, ride)
├── assets/                 # Static assets and fonts
├── components/             # Reusable UI components
│   ├── Admin/              # Admin-specific components
│   └── common/             # Shared components
├── constants/              # Application constants
├── pages/                  # Page components
├── sections/               # Page sections
├── types/                  # TypeScript type definitions
└── utils/                  # Utility functions and hooks
```

---

## ✨ Core Features

### 1. API Integration

* Centralized API setup in `src/api/api.ts`
* Modular service structure:

  * **Bike Service**: Bike management and availability
  * **User Service**: Authentication & user management
  * **Station Service**: Station info and search
  * **Review Service**: Bike reviews and ratings
  * **Payment Service**: Payment processing
  * **Ride Service**: Ride tracking and management

---

### 2. Authentication & Authorization

* JWT-based authentication
* Role-based access control (Admin/User)
* Protected routes and session persistence

```ts
// Example usage
const { role, token, setAuth, logout } = useAuth();
```

---

### 3. State Management

* **Context Providers**:

  * `AuthProvider` → Authentication state
  * `LoaderProvider` → Loading states
  * `AlertProvider` → Notifications
  * `PriceProvider` → Real-time pricing
  * `AuthPopupProvider` → Authentication modals

---

### 4. Storage Management

```ts
import { storageManagement } from "./utils/storageManagement";

// Usage
storageManagement.set("key", value);
storageManagement.get("key");
storageManagement.delete("key");
```

---

### 5. Real-time Features

* **WebSocket integration** for:

  * Live ride tracking
  * Real-time pricing updates
  * Instant notifications

---

### 6. Maps & Navigation

* Display station locations
* Route visualization
* Ride tracking
* Nearby station search

---

### 7. Cloudinary Integration

* Secure image uploads and storage
* Automatic transformations for responsive delivery
* CDN delivery for optimized performance

---

## ⚙ Environment Configuration

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://YOUR_API_SERVER:8080
VITE_RIDE_WS_URL=ws://YOUR_API_SERVER:27770/rides
VITE_PAYMENT_WS_URL=ws://YOUR_API_SERVER:9091/payment-ws
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_preset
```

### Cloudinary Setup

1. **Sign Up / Log In** at [Cloudinary](https://cloudinary.com/)
2. **Get Cloud Name** from the Dashboard.
3. **Create an Upload Preset**:

   * Navigate to **Settings → Upload → Upload Presets**
   * Create a new preset (e.g., `ebike-image-store`)
   * Use **Unsigned** preset for direct frontend uploads
4. Add values to your `.env` file:

```env
VITE_CLOUDINARY_CLOUD_NAME=your-cloud-name
VITE_CLOUDINARY_UPLOAD_PRESET=your-upload-preset
```

---

## 🧩 Component Development

### Protected Routes

```tsx
<ProtectedRoute allowedRoles={["admin"]}>
  <AdminComponent />
</ProtectedRoute>
```

---

### API Usage Examples

```ts
// Bike operations
const bikes = await bikeApi.getBikes();
const stations = await bikeApi.getStations();
const nearbyStations = await bikeApi.getNearbyStations(lat, lng, radius);
```

---

## 🎨 Styling

* TailwindCSS for utility-first styling
* Responsive design with custom CSS where needed
* Component-based design for consistency

---

## ⚡ Build & Deployment

1. Set environment variables in `.env`
2. Build the application:

```bash
yarn build
```

3. Deploy the contents of the `dist/` folder

---

## 🛠 Development Guidelines

* Follow **TypeScript best practices**
* Use **component composition patterns**
* Implement proper error handling
* Follow the established folder structure
* Use **typed interfaces** for API data

---

## 📈 Performance Optimization

* Code splitting for lazy loading routes
* Loading indicators for async data
* Image handling via Cloudinary
