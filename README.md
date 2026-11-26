# Prompt Master

A Claude Code mod that rewrites a rough prompt into a clearer one before you send it.

## What it adds

A **✦ Prompt Master** button above the message box.

> **Note:** In the Claude desktop app, the button does not appear on a brand-new session screen. Send any short message first (for example `hi`), and the **✦ Prompt Master** button appears above the message box.

**If the mod can read your draft:**

1. Type a rough prompt.
2. Click **✦ Prompt Master**.
3. The rewrite replaces your draft. Check it, then send. **Undo** restores your original text, and **Dismiss** hides the note.

**If the message box is empty, or the app does not let the mod read it:**

1. Click **✦ Prompt Master**. A **Rough prompt** field opens.
2. Type or paste your prompt and press Enter.
3. Review the result, then choose:
   - **Send**: sends the rewrite.
   - **Edit first**: puts it in the message box, or copies it if the box cannot be reached.
   - **Copy**: copies it to the clipboard.
   - **Discard**: throws it away.

It also adds a command, `/pm your rough prompt`, which shows the result above the message box. `/pm` on its own opens the field.

While a rewrite is running you can press **Cancel**. If you change your draft during that time, the mod does not overwrite it and shows the result above the box instead. If a rewrite fails, a short notice appears and your draft is left alone.

## Before and after

An illustrative example. The wording you get will differ.

**Before**

```
fix teh login bug, users get logged out randomly
```

**After**

```
Fix the login bug where users get logged out at random. First find the cause. If you need details such as steps to reproduce or error messages, ask me.
```

## How it works

- Each rewrite is one extra Claude Sonnet call on your account.
- Only the text being rewritten is sent in that call, along with the rewriting instructions. The conversation history is not included.
- The instructions tell the model to keep your intent, facts, names, paths, links, code and language, and not to invent requirements. Always read the result before sending it.

## Requirements

- A Claude Code version that supports mods. This one was built with version 2.1.332 on Windows.
- **Hooks must be enabled.** If your settings contain `"disableAllHooks": true`, the mod does not load. Setting it to `false` also turns on every other hook you have configured, so check those first. An organization policy can also block mods.

## Install

Use one of these two options, not both.

### Option A: install from GitHub

At the prompt of a terminal session:

```
/plugin install prompt-master --marketplace AWeeHub/prompt-master
```

From a shell:

```
claude plugin install prompt-master --marketplace AWeeHub/prompt-master
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `AWeeHub/prompt-master`, then Add plugin.

Then open a new session.

### Option B: run it from a folder

1. Clone this repository into a folder you will keep:

   ```
   git clone https://github.com/AWeeHub/prompt-master.git ~/.claude/mods/prompt-master
   ```

2. Open your user settings file, `~/.claude/settings.json` (on Windows, `.claude\settings.json` in your user folder). Add the folder to `CLAUDE_CODE_PLUGIN_DIRS`, and make sure hooks are enabled:

   ```json
   {
     "disableAllHooks": false,
     "env": {
       "CLAUDE_CODE_PLUGIN_DIRS": "~/.claude/mods/prompt-master"
     }
   }
   ```

   Merge these keys into your existing file. Do not replace the whole file. If `CLAUDE_CODE_PLUGIN_DIRS` already has a value, add this folder to it, separated by `;` on Windows or `:` on macOS and Linux.

3. Restart Claude Code and open a new session. Send a short message first; the button then appears above the message box.

## Remove

**If you used option A**, run this from a shell, then restart Claude Code:

```
claude plugin uninstall prompt-master@prompt-master
```

**If you used option B:**

1. In `~/.claude/settings.json`, delete this folder from `CLAUDE_CODE_PLUGIN_DIRS`. Delete the whole entry if it was the only folder.
2. Restart Claude Code.
3. Delete the `~/.claude/mods/prompt-master` folder if you no longer want the files.

## Screenshots

_Screenshots coming soon._

<!-- Add the images to docs/screenshots/, then remove this comment and the line above.

![The Prompt Master button above the message box](docs/screenshots/01-button.png)
![A rough prompt before the rewrite](docs/screenshots/02-before.png)
![The rewritten prompt with Undo and Dismiss](docs/screenshots/03-after.png)
![The Rough prompt field](docs/screenshots/04-field.png)
![The result with Send, Edit first, Copy and Discard](docs/screenshots/05-result.png)
-->

## Tests

```
claude plugin test .
```

## License

[MIT](LICENSE)
