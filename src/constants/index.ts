export const APP_CONFIG = {
  name: 'Manus AI',
  version: '1.0.0',
  description: 'AI对话助手',
} as const;

export const UI_CONFIG = {
  sidebar: {
    width: 320,
    collapsedWidth: 60,
  },
  message: {
    maxWidth: 768,
    animationDuration: 200,
  },
  input: {
    maxHeight: 128,
    minHeight: 48,
  },
} as const;

export const KEYBOARD_SHORTCUTS = {
  newChat: 'cmd+k',
  search: 'cmd+f',
  send: 'enter',
  newLine: 'shift+enter',
} as const;

export const MOCK_USER = {
  id: 'user-1',
  name: 'Manus',
  points: 500,
} as const;