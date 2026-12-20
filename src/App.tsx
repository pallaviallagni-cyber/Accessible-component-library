
import { Button } from './components/Button/Button';
import { Input } from './components/Input/Input';
import './App.css';

function App() {
  return (
    <main className="app">
      <h1>Accessible Component Library</h1>
      <p>Reusable React components with accessibility support.</p>

      <section>
        <h2>Button Components</h2>
        <div className="button-group">
          <Button variant="primary">Primary Button</Button>
          <Button variant="secondary">Secondary Button</Button>
          <Button variant="danger">Delete Button</Button>
          <Button disabled>Disabled Button</Button>
          <Button loading>Loading Button</Button>
        </div>
      </section>

      <section>
        <h2>Input Components</h2>

        <Input
          id="email"
          label="Email Address"
          placeholder="Enter your email"
          type="email"
          required
        />

        <Input
          id="fullname"
          label="Full Name"
          placeholder="Enter your full name"
        />

        <Input
          id="password"
          label="Password"
          placeholder="Enter your password"
          type="password"
        />

        <Input
          id="error-email"
          label="Invalid Email"
          placeholder="Enter your email"
          error="Please enter a valid email address"
        />
      </section>
    </main>
  );
}

export default App;
