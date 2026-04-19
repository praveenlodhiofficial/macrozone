# MacroZone

MacroZone is a lightweight macro tracker built with [Expo](https://expo.dev) and [React Native](https://reactnative.dev). Log meals with calories, protein, carbs, and fat; review recent entries on the home screen and browse your full history in one place. Data is stored locally on the device using AsyncStorage.

## Features

- **Home** — Today’s date, macro summary cards with goals, and recent meals.
- **Add Meals** — Quick form to save a meal and its macros.
- **All Meals** — Chronological list (newest first) with delete support.

## Tech stack

- Expo SDK ~55, Expo Router (file-based routing under `src/app`)
- React 19, React Native, TypeScript
- `@react-native-async-storage/async-storage` for persistence
- ESLint and Prettier for code quality

## Requirements

- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/) (ships with Node)

For device testing, use [Expo Go](https://expo.dev/go) or a development build; see the [Expo workflow docs](https://docs.expo.dev/workflow/overview/) for emulators and simulators.

## Getting started

Clone the repository, install dependencies, and start the dev server:

```bash
npm install
npm run start
```

Then press `a` for Android, `i` for iOS, or `w` for web in the terminal, or scan the QR code with Expo Go.

### Useful scripts

| Command            | Description                    |
| ------------------ | ------------------------------ |
| `npm run start`    | Start Expo (same as `expo start`) |
| `npm run android`  | Start with Android             |
| `npm run ios`      | Start with iOS                 |
| `npm run web`      | Start for web                  |
| `npm run lint`     | Run ESLint                     |
| `npm run lint:fix` | Run ESLint with auto-fix       |
| `npm run format`   | Format with Prettier           |
| `npm run format:check` | Check formatting with Prettier |

## Project layout

| Path | Purpose |
| ---- | ------- |
| `src/app/` | Routes and layouts (Expo Router) |
| `src/components/` | UI components and screens sections |
| `src/storage/` | AsyncStorage helpers for meals |
| `src/types/` | Shared TypeScript types |
| `src/styles/` | Global styles and theme tokens |
| `assets/` | Images, icons, and splash assets |

Path aliases: `@/*` maps to `src/*`; `@/assets/*` maps to `assets/*` (see `tsconfig.json`).

## Learn more

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
