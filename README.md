# Mini AI Studio

A natural language application builder inspired by Google AI Studio's Build Mode.

## Features

- **Prompt-to-App:** Describe your app idea in plain English and see it come to life.
- **Live Preview:** Interactive preview powered by CodeSandbox Sandpack.
- **IDE Interface:** Multi-file support with a built-in code editor.
- **Modern Stack:** Built with Next.js, TypeScript, and Tailwind CSS.

## Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Development Server:**
   ```bash
   npm run dev
   ```

3. **Open in Browser:**
   Navigate to `http://localhost:3000`.

## Architecture

- `src/components`: UI components including the Sidebar, Header, and Preview.
- `src/lib/parser.ts`: Logic for generating application structures from prompts.
- `src/lib/store.ts`: Application templates and state management.

## Testing

Run tests using Vitest:
```bash
npm test
```
