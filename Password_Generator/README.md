# Password Generator

A modern and responsive Password Generator built using **React.js and Tailwind CSS**. Generate customizable passwords instantly by selecting password length and including numbers or special characters.

## Features

- **Custom Password Length:** Adjust password length from 6 to 100 characters.
- **Include Numbers:** Option to include numeric characters (0–9).
- **Include Special Characters:** Option to include special symbols.
- **Instant Generation:** Automatically generates a new password when settings change.
- **Copy to Clipboard:** Copy generated passwords with a single click.
- **Responsive UI:** Clean and modern interface built with Tailwind CSS.
- **Interactive Design:** Smooth hover effects, transitions, and button animations.

## Tech Stack

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- React Hooks (`useState`, `useCallback`, `useEffect`, `useRef`)

## Installation & Setup

**1. Clone the repository**

```bash
git clone <your-repository-url>
```

**2. Navigate to the project directory**

```bash
cd password-generator
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

## How It Works

1. Select the desired password length using the range slider.
2. Enable Numbers to include numeric characters.
3. Enable Characters to include special symbols.
4. The application automatically generates a password based on your selected options.
5. Click the Copy button to copy the generated password.

## React Concepts Used

- **useState:** Manages password length, character options, and generated password.
- **useCallback:** Memoizes the password generation function.
- **useEffect:** Regenerates the password when configuration changes.
- **useRef:** Accesses the password input element for clipboard operations.

## Future Improvements

- Password strength indicator.
- Generate passwords using cryptographically secure randomness.
- Copy confirmation notification.
- Option to exclude similar characters.
- Dark and light themes.

## Author

Developed as a React.js practice project to understand React Hooks, state management, and Tailwind CSS styling.

---

**If you find this project useful, consider giving it a star!**