
# Accessible Component Library

A reusable React component library built using React,
TypeScript and Vite.

## Features

- Reusable Button component
- Accessible Input component
- Checkbox component
- Badge component
- Card component
- Keyboard accessibility
- Automated testing
- Storybook documentation
- TypeScript support

## Installation

```bash
npm install your-package-name
```

## Usage

```tsx
import {
  Button,
  Input,
  Checkbox,
  Badge,
  Card
} from 'your-package-name'

import 'your-package-name/style.css'

function App() {
  return (
    <Card title="Welcome">
      <Input label="Email" />
      <Button>Submit</Button>
      <Checkbox label="Accept terms" />
      <Badge variant="success">Active</Badge>
    </Card>
  )
}

export default App
```

## Technologies

- React
- TypeScript
- Vite
- Tailwind CSS
- Storybook
- Vitest
- Testing Library
- axe-core
