
# Chef Menu App (Expo React Native)
This is a small React Native (Expo) example app implementing the PoE requirements you provided.

## Features implemented
- Chef can add menu items with: Dish Name, Description, Course (predefined), Price.
- Predefined courses: Starters, Mains, Dessert, Drinks.
- Home screen displays complete menu, total number of items and the average price broken down by course.
- Separate "Manage Items" screen to add and remove items (final PoE requirement: adding moved to separate screen).
- Items are stored in an in-memory array (as requested).
- Separate "Filter" screen for guests to filter the menu by course.

## How to run
1. Install Expo CLI (if you don't have it): `npm install -g expo-cli`
2. Install dependencies: `npm install`
3. Start the project: `npm start` (or `expo start`)
4. Open on device with Expo Go or in an emulator.

## Files
- `App.js` - main app
- `package.json` - dependencies and scripts

This is a basic reference app. For production you'd add persistent storage (AsyncStorage or backend), input validation, and improved UI/UX.
