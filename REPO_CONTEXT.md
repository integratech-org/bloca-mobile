# BLOCA Mobile - Repository Context

## Overview

Mobile application for BLOCA machine operators built with React Native and Expo.
Provides feedstock submission, batch tracking, remote machine control, and
real-time monitoring capabilities.

**Tech Stack:**

- React Native 0.86.0
- Expo 57
- React 19.2.3
- TypeScript 6.0.3
- heroui-native 1.0.5 (UI components)
- tailwind-variants 3.2.2 (tv for component variants)
- TailwindCSS 4.3.2
- phosphor-react-native 3.0.6 (icons)
- victory-native 42.0.1 (charts/gauges)
- expo-router 57 (navigation)
- @tanstack/react-query 5.107.1 (data fetching)
- zustand 5.0.15 (state management)

## Structure

```
src/
├── app/                          # Expo Router file-based routes
│   ├── (app)/                   # Authenticated app layout
│   │   ├── (tabs)/             # Bottom tab navigation
│   │   │   ├── batch-processing/  # Batch processing screens
│   │   │   │   ├── active-tracking.tsx   # Live batch monitoring
│   │   │   │   ├── feedstock-validation.tsx
│   │   │   │   └── start-batch.tsx
│   │   │   ├── history/        # Batch history screens
│   │   │   ├── _layout.tsx     # Tab bar layout (4 tabs)
│   │   │   └── index.tsx       # Dashboard home
│   │   └── settings/           # Settings screens
│   └── auth/                   # Authentication screens
├── components/                  # Shared UI components
│   ├── ui/                     # Base UI primitives
│   └── process-variable/       # Process variable tiles
├── features/                   # Feature-based modules
│   ├── auth/                   # Authentication feature
│   │   └── components/        # Auth-specific components
│   └── batch-processing/      # Batch processing feature
│       ├── api/               # API schemas and types
│       ├── components/        # Feature components
│       │   ├── phase-card.tsx           # Dynamic phase progress card
│       │   ├── status-pill.tsx          # Phase status indicator
│       │   ├── radial-gauge.tsx         # Circular progress gauge
│       │   ├── live-readings-grid.tsx   # Real-time telemetry
│       │   └── ...
│       ├── data/              # Mock data
│       │   └── mock-phase-progress.ts   # Phase progress examples
│       └── types.ts           # Feature types
└── lib/                       # Utility libraries

assets/                         # Static assets (images, fonts)
```

## Entry Points & Key Files

### Navigation

- `src/app/_layout.tsx` - Root layout with theme provider
- `src/app/(app)/(tabs)/_layout.tsx` - Bottom tab bar (4 tabs: Dashboard, Batch
  Processing, Batches, Settings)

### Batch Processing

- `src/app/(app)/(tabs)/batch-processing/active-tracking.tsx` - Live batch
  monitoring with phase cards
- `src/features/batch-processing/components/phase-card.tsx` - Circular progress
  card for 5 phases
- `src/features/batch-processing/components/status-pill.tsx` - Phase status pill
  with tv variants
- `src/features/batch-processing/types.ts` - ProcessPhase and PhaseProgress
  types

### Configuration

- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript config (strict mode enabled)
- `eslint.config.js` - ESLint + Prettier config
- `tailwind.config.js` - Tailwind CSS configuration

## Architecture

### Component Patterns

- **heroui-native components**: Surface, Typography, Button, etc.
- **tv (tailwind-variants)**: Used for component variants with slots
- **Semantic color tokens**: `success`, `danger`, `warning`, `info`, `accent`,
  `muted`
- **useCSSVariable**: For dynamic theme colors from CSS variables

### Data Flow

- React Query for server state
- Zustand for client state
- Mock data in `/data/` folders during development

### Phase Progress System

Five processing phases with dynamic circular progress cards:

1. **Shredding** - Warning color (yellow/amber)
2. **Heating** - Danger color (red/orange)
3. **Compacting** - Accent color (brown/orange)
4. **Cooling** - Info color (blue)
5. **Validating** - Success color (green)

Display modes:

- **Percentage mode**: Shows completion percentage (e.g., "60%") when no
  `currentValue` provided
- **Value mode**: Shows custom value (e.g., "24°C", "10psi") when `currentValue`
  is provided
- Optional `targetValue` field available for future use
- `progress` (0-1) controls the circular arc animation
- `displayValue` logic: `currentValue || Math.round(progress * 100) + '%'`

## Coding Patterns (SE's Style)

### Naming Conventions

- **Files**: kebab-case (`phase-card.tsx`, `status-pill.tsx`)
- **Components**: PascalCase (`PhaseCard`, `StatusPill`)
- **Types**: PascalCase (`PhaseProgress`, `ProcessPhase`)
- **Constants**: UPPER_SNAKE_CASE (`PHASE_CONFIG`)

### Component Structure

```typescript
import { Surface, Typography, tv } from 'heroui-native';
import type { VariantProps } from 'tailwind-variants';

// 1. tv variants with slots
const componentName = tv({
  slots: {
    container: 'base-classes',
    text: 'text-classes',
  },
  variants: {
    variant: {
      primary: { container: 'bg-primary', text: 'text-primary' },
      secondary: { container: 'bg-secondary', text: 'text-secondary' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

// 2. Type from variants
type ComponentVariants = VariantProps<typeof componentName>;

// 3. Props interface
interface Props extends ComponentVariants {
  children: React.ReactNode;
}

// 4. Component
export function ComponentName({ variant, children }: Props) {
  const slots = componentName({ variant });
  return (
    <View className={slots.container()}>
      <Typography.Paragraph className={slots.text()}>
        {children}
      </Typography.Paragraph>
    </View>
  );
}
```

### Color Usage

- **Always use semantic tokens**: `bg-success`, `text-danger`, `border-warning`
- **Never hard-code colors**: ❌ `#FF0000`, `#8B4513`
- **Use CSS variables for dynamic colors**: `useCSSVariable('--color-success')`
- **Use opacity modifiers**: `bg-danger/10`, `bg-success/5`

### File Organization

- Types in `/types.ts` files
- Mock data in `/data/` folders
- Feature-based structure (`/features/{feature-name}/`)
- Components, API, and types grouped by feature

### TypeScript

- Strict mode enabled
- Explicit types for props and returns
- Use `type` for unions, `interface` for objects
- Import types with `import type`

## Dependencies

### UI & Styling

- **heroui-native**: Component library
- **tailwind-variants (tv)**: Variant management
- **TailwindCSS**: Utility-first CSS
- **uniwind**: Tailwind integration for React Native
- **phosphor-react-native**: Icon library

### Charts & Visualization

- **victory-native**: Charts and radial gauges
- **react-native-svg**: SVG support

### Navigation & Routing

- **expo-router**: File-based routing
- **react-native-screens**: Native screen primitives
- **react-native-safe-area-context**: Safe area handling

### State & Data

- **@tanstack/react-query**: Server state management
- **zustand**: Client state management
- **zod**: Schema validation

### Development

- **TypeScript**: Type safety
- **ESLint**: Linting
- **Prettier**: Code formatting
- **Husky**: Git hooks
- **lint-staged**: Pre-commit linting

## Commands

```bash
# Development
npm start              # Start Expo dev server
npm run android       # Run on Android
npm run ios           # Run on iOS
npm run web           # Run on web

# Code Quality
npm run lint          # Run ESLint
npm run lint:fix      # Fix ESLint issues
npm run prettier:check # Check formatting
npm run prettier:fix  # Fix formatting
npm run ts-check      # TypeScript type checking
npm run format        # Format all files

# Git Hooks
npm run pre-commit    # Run lint-staged (auto on commit)
```

## Conventions

### Branch Naming

- `feat/feature-name` - New features
- `fix/bug-description` - Bug fixes
- `chore/task-description` - Maintenance tasks

### Commit Style

Conventional Commits format:

```
feat(scope): short description

Longer description if needed.

- Bullet points for details
```

Types: `feat`, `fix`, `chore`, `docs`, `style`, `refactor`, `test`

### PR Style

- Title: Conventional Commits format
- Description: What changed, why, and how to test
- Link related issues

## Known Issues / Gotchas

### React Native & Expo

- Expo 57 requires specific package versions - check docs at
  https://docs.expo.dev/versions/v57.0.0/
- Always restart dev server after installing new packages
- Clear Metro bundler cache if seeing stale imports: `npx expo start -c`

### TypeScript

- Strict mode is enabled - all types must be explicit
- Use `import type` for type-only imports to avoid runtime overhead

### Styling

- TailwindCSS v4 has different syntax than v3
- Some Tailwind classes may not work in React Native - check uniwind docs
- Always test on physical device for accurate styling

### Icons

- phosphor-react-native requires specific import paths:
  `phosphor-react-native/src/icons/{IconName}`
- Not all icon variants are available - check library docs

### Phase Progress Cards

- `progress` prop is 0-1 (not percentage)
- `currentValue` overrides percentage display
- `targetValue` triggers target label display
- Use semantic color tokens for phase colors

## Recent Changes

### Latest: Phase Progress Cards Implementation (2026-01-09)

- Refactored `phase-card.tsx` to support 5 dynamic phases with circular progress
  gauge
- Added `ProcessPhase` and `PhaseProgress` types
- Updated `status-pill.tsx` with tv variants for all 5 phases
- Created mock data for testing (percentage and value display modes)
- All phases use semantic color tokens (warning, danger, accent, info, success)
- Validating phase uses success/green color
- Supports flexible display: percentage or custom value (e.g., "24°C", "10psi")
- Component ready for real-time backend integration

### Previous: Tab Navigation Update (commit 48bf725)

- Updated tab bar to 4 tabs (removed Quality Grade)
- Added batches icon to Batch Processing tab

## Last Updated

**Date:** 2026-01-09  
**Branch:** main  
**Commit:** 48bf725 (HEAD -> main, origin/main)  
**Reflects:** Phase progress cards implementation
