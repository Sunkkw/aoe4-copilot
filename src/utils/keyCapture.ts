const MODIFIER_KEYS = new Set(['Control', 'Alt', 'Shift', 'Meta']);

function normalizeSingleKeyForElectron(e: KeyboardEvent): string | null {
  if (MODIFIER_KEYS.has(e.key)) return null;

  const code = e.code;
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (/^F([1-9]|1[0-2])$/.test(e.key)) return e.key;

  const map: Record<string, string> = {
    ArrowUp: 'Up',
    ArrowDown: 'Down',
    ArrowLeft: 'Left',
    ArrowRight: 'Right',
    Space: 'Space',
    ' ': 'Space',
    Tab: 'Tab',
    Backspace: 'Backspace',
    Delete: 'Delete',
    Escape: 'Escape',
    Enter: 'Enter',
    Period: '.',
    Comma: ',',
    Slash: '/',
    Backquote: '`',
    Minus: '-',
    Equal: '=',
    BracketLeft: '[',
    BracketRight: ']',
  };

  return map[code] ?? map[e.key] ?? (e.key.length === 1 ? e.key.toUpperCase() : e.key);
}

/**
 * Converts a keyboard event into a valid Electron globalShortcut Accelerator (e.g. "Alt+Right").
 */
export function keyboardEventToAccelerator(e: KeyboardEvent): string | null {
  const mainKey = normalizeSingleKeyForElectron(e);
  if (!mainKey) return null;

  const parts: string[] = [];
  if (e.ctrlKey) parts.push('Control');
  if (e.altKey) parts.push('Alt');
  if (e.shiftKey) parts.push('Shift');
  if (e.metaKey) parts.push('Super');
  parts.push(mainKey);
  return parts.join('+');
}

/**
 * Converts a single key press into a clean in-game key token for Grid/Custom game hotkeys (e.g. "Q", "Ctrl + .").
 */
export function keyboardEventToGameKey(e: KeyboardEvent): string | null {
  const mainKey = normalizeSingleKeyForElectron(e);
  if (!mainKey) return null;

  const parts: string[] = [];
  if (e.ctrlKey) parts.push('Ctrl');
  if (e.altKey) parts.push('Alt');
  if (e.shiftKey) parts.push('Shift');
  parts.push(mainKey);
  return parts.join(' + ');
}

export function formatAcceleratorForDisplay(acc: string): string {
  return acc
    .replace('Control', 'Ctrl')
    .replace('Right', '→')
    .replace('Left', '←')
    .replace('Up', '↑')
    .replace('Down', '↓')
    .replace(/\+/g, ' + ');
}
