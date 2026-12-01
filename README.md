# Simple Todo (React Native + useReducer)

A simple Todo list mobile application built with React Native, Expo, and TypeScript as part of the React Native course (Weekly Assignment 5) at Oulu University of Applied Sciences.

## Features

- Add new tasks to the list
- Toggle task completion status (strikethrough)
- Delete tasks from the list
- State managed in memory using `useReducer` inside a custom hook (`hooks/useTodos.ts`)

## Project Structure

```text
├── hooks/
│   └── useTodos.ts    # Custom hook containing useReducer state logic
├── App.tsx            # Main UI component
├── package.json
└── tsconfig.json
```

# Getting Started

## 1. Clone the repository:
    git clone [https://github.com/KoskiTu/Viikkoteht-v-5.git](https://github.com/KoskiTu/Viikkoteht-v-5.git)
    cd Viikkoteht-v-5

## 2. Install dependencies:
    npm install

## 3. Start the Expo development server:
    npx expo start

## 4. Open the app using Expo Go on your mobile device or run it in an Android/iOS emulator.