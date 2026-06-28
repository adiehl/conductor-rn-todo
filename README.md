# conductor-rn-todo

React Native / Expo Go todo-list app built by 3 Conductor v2 workers coordinated by an improved daemon.

## Build Split

- Worker 1: Core app structure and the main todo list experience
- Worker 2: Add, edit, and delete flows with AsyncStorage persistence
- Worker 3: Styling, theming, Expo configuration, CI automation, and repository docs

## CI

GitHub Actions runs `npx expo-doctor` on every push through [`expo-check.yml`](.github/workflows/expo-check.yml).
