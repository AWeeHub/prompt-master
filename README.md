# Prompt Master

Adds a **✦ Prompt Master** button above the message box. It rewrites a rough prompt into a clearer one before you send it.

> **Note:** In the Claude desktop app, the button does not appear on a brand-new session screen. Send any short message first (for example `hi`), and the **✦ Prompt Master** button appears above the message box.

- If the draft in the message box can be read, one click replaces it with the rewrite (Undo restores it).
- Otherwise a field opens: paste the rough prompt, press Enter, then Send, Edit first, Copy or Discard.
- `/pm your rough prompt` does the same from the message box.

Each rewrite is one Sonnet call on your account.

## Install

At the prompt of a terminal session:

```
/plugin install prompt-master --marketplace AWeeHub/prompt-master
```

From a shell:

```
claude plugin install prompt-master --marketplace AWeeHub/prompt-master
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `AWeeHub/prompt-master`, then Add plugin.
