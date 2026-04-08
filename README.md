React Native Metallicus App
App Name: HelloMetal

A mobile app to display alert and display dog image from api when buttons are pressed, built using **React Native with Expo**

## Setup Instructions

    # Editor: Use your preferred editor, (Recommended): VS Code

# Env Setup

    Install node
    Install yarn: Open terminal and run `npm install -g yarn`
    Install expo-cli: Open terminal and run `npm install -g expo-cli`

1. # Setup Project

   **Clone or Download the Project**

   ```bash
   git clone https://github.com/Mubalama/helloMetal.git | or download Zip file and open in your prefered editor
   cd helloMetal
   To Install dependencies: from terminal and run #`npx expo install`
   For particular dependecies Ex: in our project use:

    npm install @react-navigation/native
    # or if using yarn
    yarn add @react-navigation/native

    # AND

    npm install @react-navigation/stack
    # or
    yarn add @react-navigation/stack


    # Required dependencies for React Navigation
    npm install react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated

    # If using Expo, do this instead:
    yarn add react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated

   ```

2. # Start the Expo Server
   npx expo start

# Run on your device or emulator

    - Press a : to open Android Emulator
    - Press i : to open iOS Simulator
    Scan the QR code in Expo Go app (iOS/Android)
    Or run on emulator via Expo CLI

3. # Assumptions Made
   - The app operates online using remote data from API.
   - images are displaying in a random fashion, everytime the image screen is loaded it display new different image
   - API is integrated — this load image from api
   - The app is built using TypeScript for better type safety. but can be mixed with Js when necessary.

4. # Implemented Features:

   ✅ Local State management.
   ✅ Error handling implemented in imagePage.tsx: logic to
   catch invalid or missing data
   ✅ Home screen with interactive buttons
   ✅ Display Alert
   ✅ Vibrate the device on Hello Button pressed
   ✅ Image screen for displaying image responses from API
   ✅ Loading state
   ✅ Clean MVVM structure
   ✅ Built with Expo for easy testing

5. # File/Folder Structure

   /assets
   └── Contains vectors/icons/images
   /src
   ├── components # Reusable UI items : components.tsx
   ├── navigation # Navigation stack
   ├── pages # Views or screens for app

   App.tsx # App entry point

6. # Development / Architecture: Built With
   - React Native + Expo
   - TypeScript
   - React Navigation
   - MVVM Design Pattern (but limited to minimal version of the App)
