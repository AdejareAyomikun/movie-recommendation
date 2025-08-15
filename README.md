Movie Recommendation App (React Native + Expo)

A mobile app that lets users browse trending movies, view rich details, and save favorites locally. Built to mirror a real-world, scalable workflow: third-party API integration, reusable UI components, local persistence, smooth navigation/animations, and clean TypeScript architecture.

✨ Features
1) API Integration

Fetch Trending and Recommended movies from a public API (e.g., TMDB).

Robust loading, empty, and error states.

Image caching for posters/backdrops (Expo + React Native Image).

2) Dynamic Routing (Mobile)

React Navigation stack with typed route params.

Deep linking support (optional) for opening specific movie detail screens.

3) Favorites & Local Storage

Save/remove movies to Favorites using AsyncStorage.

Persistent favorites across app restarts.

Simple Favorites manager with helper utilities.

4) Interactive & Responsive UI

Styled Components for themeable, reusable UI.

Touchable cards with subtle animations.

Responsive grids/lists using Flexbox and Dimensions.

Accessibility-minded components (labels, roles, hitSlop).

5) Search & Discovery (Optional)

Search movies by title with debounced queries.

Empty-state guidance and quick actions.

6) Clean Architecture & DX

TypeScript everywhere (strict mode).

Separation of concerns (services, components, screens, storage).

ESLint + Prettier ready (optional).

Small, composable hooks for data fetching and state.

🧰 Tech Stack

Framework: React Native (Expo)

Language: TypeScript

Navigation: @react-navigation/native, @react-navigation/stack

Styling: styled-components (+ styled-components/native types)

Data Fetching: fetch API (or Axios)

Local Storage: @react-native-async-storage/async-storage

Images: React Native Image (with Expo asset handling)

State (lightweight): React hooks + local component state

Build & Distribution: Expo Go / EAS Build

📁 Project Structure
/src
  /components
    MovieCard.tsx
    MovieList.tsx
    Rating.tsx
    Loader.tsx
    ErrorState.tsx
  /screens
    HomeScreen.tsx
    DetailsScreen.tsx
    FavoritesScreen.tsx
    SearchScreen.tsx
  /services
    api.ts          // TMDB helpers (trending, details, search, recommendations)
  /storage
    favorites.ts    // save/get/remove favorites
  /hooks
    useMovies.ts    // data fetching hooks + status
  /types
    movie.ts        // shared movie types & DTOs
/App.tsx