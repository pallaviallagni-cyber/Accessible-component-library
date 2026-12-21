
import { useState } from 'react'

import {
  Button,
  Input,
  Checkbox,
  Badge,
  Card,
} from 'accessible-component-library-v2'

import 'accessible-component-library-v2/style.css'

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [accepted, setAccepted] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  return (
    <main style={{ maxWidth: 850, margin: '40px auto', padding: 20 }}>
      <h1>Accessible Component Library</h1>
      <p>Testing installed npm package — Version 1.0.0</p>

      <Card title="Button Components">
        <Button variant="primary">Primary</Button>
        {' '}
        <Button variant="secondary">Secondary</Button>
        {' '}
        <Button variant="danger">Danger</Button>
      </Card>

      <Card title="Input Components">
        <Input
          label="Full Name"
          value={name}
          placeholder="Enter your name"
          onChange={(event) => setName(event.target.value)}
        />

        <Input
          label="Email Address"
          type="email"
          value={email}
          placeholder="Enter your email"
          onChange={(event) => setEmail(event.target.value)}
        />
      </Card>

      <Card title="Checkbox Component">
        <Checkbox
          label="I accept the terms and conditions"
          checked={accepted}
          onChange={(event) => setAccepted(event.target.checked)}
        />
      </Card>

      <Card title="Badge Components">
        <Badge variant="success">Success</Badge>
        {' '}
        <Badge variant="warning">Pending</Badge>
        {' '}
        <Badge variant="danger">Error</Badge>
        {' '}
        <Badge variant="info">Information</Badge>
      </Card>

      <Card title="Registration Form">
        <form onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(true)
        }}>
          <Input
            label="Your Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <Input
            label="Your Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <Checkbox
            label="I agree to register"
            checked={accepted}
            onChange={(event) => setAccepted(event.target.checked)}
            required
          />

          <Button type="submit" disabled={!accepted}>
            Register
          </Button>
        </form>

        {submitted && (
          <p role="status">Registration submitted successfully!</p>
        )}
      </Card>
    </main>
  )
}

export default App
