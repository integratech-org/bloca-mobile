# BLOCA Mobile - Repository Context

## Overview

**BLOCA Mobile** is the operator-facing mobile application for the BLOCA machine
production system. Built with React Native and Expo, it provides machine
operators with tools to submit feedstock batches, monitor real-time production
progress, and remotely control machines.

**Technology Stack**:

- React Native 0.86.0
- Expo ~57.0.4
- TypeScript 6.0.3
- Expo Router (file-based routing)
- TailwindCSS 4.3.2
- Zustand (state management)
- Victory Native (charts)
- React Native Skia (graphics)

**Package Manager**: Bun

## Project Structure

```
bloca-mobile/
├── src/
│   ├── app/              # Expo Router file-based routing
│   │   ├── (app)/        # Authenticated app screens
│   │   │   ├── (tabs)/   # Tab navigation (home, history, settings)
│   │   │   └── scanner/  # QR scanner screens
│   │   └── (auth)/       # Authentication screens
│   │       ├── sign-in.tsx
│   │       └── forgot-password/
│   │           ├── index.tsx         # Request reset code
│   │           ├── verify-otp.tsx    # Enter verification code
│   │           └── reset-password.tsx # Set new password
│   ├── components/       # Shared UI components
│   ├── features/         # Feature-based modules
│   │   ├── auth/         # Authentication
│   │   ├── batch-processing/  # Batch management
│   │   ├── dashboard/    # Home dashboard
│   │   ├── history/      # Batch history
│   │   ├── onboarding/   # First-time user flow
│   │   └── profile/      # User profile
│   ├── hooks/            # Custom React hooks
│   ├── stores/           # Zustand state stores
│   └── constants/        # App constants
├── assets/               # Images, fonts, icons
├── android/              # Native Android code
├── app.json              # Expo configuration
└── package.json
```

## Key Features

### 1. Authentication Flow

- **Sign In**: Email-based login (no self sign-up)
- **Forgot Password**: Request code → Verify OTP → Reset password
- **Account Creation**: Admins create operator accounts via bloca-admin
- **Deep Linking**: `blocamobile://` scheme for handling email links

### 2. Batch Management

- Submit new feedstock batches (LDPE + sand quantities)
- Track active batch progress with real-time updates
- View batch history with search and filters
- Detailed batch view with ML predictions and block images

### 3. Real-Time Features

- WebSocket connection to BLOCA Edge for live telemetry
- Real-time charts (temperature, pressure, sensor data)
- Production phase indicators (dosing, heating, compression, cooling,
  inspection)
- Quality predictions (compressive strength, surface defects)

### 4. Machine Control

- Emergency stop command
- Machine reset
- Real-time status monitoring (Idle, Running, Error, Maintenance)

### 5. Data Visualization

- Victory Native charts for telemetry
- Skia-powered graphics
- Interactive graphs (pinch-to-zoom, pan)
- Statistical summaries

## Routing (Expo Router)

Expo Router uses file-based routing with typed routes:

```
app/
├── (app)/                    # Main app (authenticated)
│   ├── (tabs)/              # Bottom tab navigation
│   │   ├── index.tsx        # Home/Dashboard
│   │   ├── history.tsx      # Batch history
│   │   └── settings/        # Settings screens
│   └── scanner/             # QR scanner
└── (auth)/                  # Auth screens (unauthenticated)
    ├── sign-in.tsx
    └── forgot-password/
        ├── index.tsx        # Request code
        ├── verify-otp.tsx   # Verify code
        └── reset-password.tsx # Reset password
```

**Navigation patterns**:

- Route groups: `(app)` and `(auth)` create layout boundaries
- Deep links: `blocamobile://forgot-password/reset-password?uid=xxx&token=xxx`
- Typed routes: Expo auto-generates route types for type-safe navigation

## Deep Linking Configuration

**Configured in `app.json`**:

```json
{
  "scheme": "blocamobile",
  "ios": {
    "bundleIdentifier": "com.integratech.bloca"
  },
  "android": {
    "package": "com.integratech.bloca"
  }
}
```

**Deep link format**:

- `blocamobile://forgot-password/reset-password?uid={uid}&token={token}`
- Opens the app and navigates to the reset password screen
- URL parameters accessible via Expo Router's `useLocalSearchParams()`

## State Management

**Zustand stores** (`src/stores/`):

- Simple, lightweight state management
- No boilerplate compared to Redux
- TypeScript-first API

## UI/Styling

**TailwindCSS + NativeWind**:

- Utility-first CSS classes
- `className` prop on React Native components
- Dark mode support via system settings

**UI Library**: `heroui-native`

- Custom component library
- Typography, buttons, inputs, modals
- Bottom sheets via `@gorhom/bottom-sheet`

## API Integration

**Backend Services**:

- **bloca-api**: REST API for batch data, user auth
- **bloca-edge**: WebSocket for real-time machine control and telemetry
- **bloca-ml**: ML predictions (compressive strength, surface quality)

**Expected API client structure** (based on similar projects):

```typescript
// src/api/ or src/services/
export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

// Feature-specific API calls
export const createUser = (data) => api.post('/users/', data);
export const resetPassword = (uid, token, password) =>
  api.post('/auth/reset-password/', { uid, token, password });
```

## Authentication System

**User Roles**:

- **Operators**: Mobile app users (created by admins)
- **Admins**: Web dashboard users (can create operators)
- **System Admins**: Full system access

**Auth Flow for New Operators**:

1. Admin creates operator account via bloca-admin web dashboard
2. Backend sends password setup email with deep link
3. Operator receives email, clicks link
4. Mobile app opens via deep link:
   `blocamobile://forgot-password/reset-password?uid=xxx&token=xxx`
5. Operator sets password in mobile app
6. Operator can now sign in

**Current Password Reset Flow** (forgot password):

1. User requests reset on `forgot-password/index.tsx`
2. Backend sends verification code
3. User enters code on `forgot-password/verify-otp.tsx`
4. User sets new password on `forgot-password/reset-password.tsx`

## Code Style & Conventions

**TypeScript**:

- Strict mode enabled
- Type-safe navigation with Expo Router
- Interfaces for API responses

**Component Patterns**:

- Functional components with hooks
- Co-located feature files (components, hooks, API calls in same feature/)
- Presentational components in `src/components/`
- Feature-specific components in `src/features/{feature}/components/`

**File Naming**:

- Components: `kebab-case.tsx` (e.g., `sign-in-form.tsx`)
- Hooks: `use-{name}.ts` (e.g., `use-auth.ts`)
- Stores: `{name}-store.ts` (e.g., `auth-store.ts`)

**Styling**:

- TailwindCSS classes via `className` prop
- Responsive utilities for different screen sizes
- Dark mode: `dark:` prefix for dark mode styles

## Development Commands

```bash
bun install              # Install dependencies
bun start                # Start Expo dev server
bun ios                  # Run on iOS simulator
bun android              # Run on Android emulator
bun web                  # Run on web (experimental)
bun lint                 # Run ESLint
bun lint:fix             # Fix linting issues
bun ts-check             # TypeScript type checking
bun format               # Format code with Prettier
```

## Environment Configuration

**`.env` variables** (used at build time):

```
EXPO_PUBLIC_API_URL=http://localhost:8000/api
EXPO_PUBLIC_WS_URL=ws://localhost:8001
```

**Access in code**:

```typescript
const apiUrl = process.env.EXPO_PUBLIC_API_URL;
```

## Build & Deployment

**EAS Build** (Expo Application Services):

```bash
# Development builds (with dev client)
eas build --profile development --platform ios
eas build --profile development --platform android

# Production builds (for app stores)
eas build --profile production --platform ios
eas build --profile production --platform android
```

**Project ID**: `cb9ef22d-dbb9-4c15-8976-b1787a1f6065`

## Testing Strategy

**Recommended approach**:

- Unit tests: Vitest or Jest for business logic
- Component tests: React Native Testing Library
- E2E tests: Detox or Maestro
- Manual testing: Expo Go app or development builds

## Related Repositories

- **bloca-api**: Django backend API
- **bloca-admin**: Next.js admin web dashboard
- **bloca-edge**: IoT edge hub for machine control
- **bloca-ml**: Machine learning service
- **bloca-firmware**: ESP32 firmware

## Common Development Scenarios

### Adding a New Screen

1. Create file in `src/app/` following the route structure
2. Add to navigation if needed (Expo Router auto-detects)
3. Add feature components in `src/features/{feature}/`

### Adding API Integration

1. Create API client functions in `src/features/{feature}/api/`
2. Use Zustand store for state management if needed
3. Handle loading, success, and error states

### Handling Deep Links

1. Links are automatically routed by Expo Router
2. Access params with `useLocalSearchParams()` hook
3. Validate params before using them

### Adding a New Feature

1. Create directory: `src/features/{feature-name}/`
2. Structure:
   ```
   features/{feature-name}/
   ├── components/       # Feature-specific components
   ├── hooks/            # Feature-specific hooks
   ├── api/              # API client functions
   └── types.ts          # TypeScript types
   ```

## Notes for AI Assistants

- This is an Expo-managed React Native app (not bare workflow)
- Uses Expo Router for navigation (file-based, not React Navigation)
- Deep linking is configured via `app.json` scheme
- TailwindCSS styles work via NativeWind
- State management is Zustand (not Redux)
- No self sign-up: operators are created by admins
- Password reset flow already exists for forgot password
- New user setup uses same reset password screen via deep link
