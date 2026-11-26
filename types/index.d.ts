export type View =
  /** Just the button. */
  | { step: 'idle' }
  /** Asking for the rough prompt, where the message box could not be read. */
  | { step: 'asking' }
  /** A rewrite is running; `id` tells a cancelled run from the current one. */
  | { step: 'working'; id: string }
  /** The rewrite is shown in the band, waiting for the person to choose. */
  | { step: 'ready'; rough: string; better: string }
  /** The rewrite replaced the draft in the message box. */
  | { step: 'filled'; rough: string; better: string }

declare module 'claude-code' {
  interface PluginState {
    'prompt-master': { view: View }
  }
}
