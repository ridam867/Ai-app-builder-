import { expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from '../app/page';

// Mock Sandpack since it's a heavy library and might have issues in test environment
vi.mock('@codesandbox/sandpack-react', () => ({
  SandpackProvider: ({ children }: any) => <div>{children}</div>,
  SandpackLayout: ({ children }: any) => <div>{children}</div>,
  SandpackCodeEditor: () => <div>Code Editor</div>,
  SandpackPreview: () => <div>Preview</div>,
  SandpackFileExplorer: () => <div>File Explorer</div>,
}));

test('Home renders the title', () => {
  render(<Home />);
  expect(screen.getByText(/Mini AI Studio/i)).toBeDefined();
});

test('Home renders the prompt input', () => {
  render(<Home />);
  expect(screen.getByPlaceholderText(/Ask AI to build something/i)).toBeDefined();
});
