# Accessible Component Library

🌐 Live Demo: https://accessible-component-library.onrender.com

A reusable React component library built with React, TypeScript, and Vite, with a focus on accessibility, reusable components, and testing.

## Components

### Button

- Primary, Secondary, and Danger variants
- Small, Medium, and Large sizes
- Loading state
- Disabled state

### Input

- Labels and placeholders
- Helper text and error messages
- Required and disabled states
- Accessible input descriptions

## Tech Stack

- React
- TypeScript
- Vite
- Storybook
- Vitest
- React Testing Library
- axe-core
- Tailwind CSS

## Installation

```bash
npm install accessible-component-library
```

## Usage

```tsx
import { Button, Input } from 'accessible-component-library';
import 'accessible-component-library/style.css';

function App() {
  return (
    <>
      <Button variant="primary" size="medium">
        Click Me
      </Button>

      <Input
        label="Your Name"
        placeholder="Enter your name"
      />
    </>
  );
}

export default App;
```

## Development

```bash
npm install
npm run dev
```

## Testing

```bash
npm run lint
npx vitest run
npm run build
npm run build:lib
npm run build-storybook
```

## License

MIT
