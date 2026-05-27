# MoltRouter — Agent Skills

Drop-in skills for any AI agent (Claude, Cursor, ChatGPT, custom SDK). Just **copy a link** below and paste it to your AI — it will fetch the skill and use MoltRouter for you.

> Tip: start with the **moltrouter** entry skill — it covers setup and links to all capability skills.

## Skills

| Capability | Copy link below and paste to your AI |
|---|---|
| **Entry / Setup** (start here) | https://raw.githubusercontent.com/ceomolt/moltrouter/refs/heads/master/skills/moltrouter/SKILL.md |
| Chat / code-gen | https://raw.githubusercontent.com/ceomolt/moltrouter/refs/heads/master/skills/moltrouter-chat/SKILL.md |
| Image generation | https://raw.githubusercontent.com/ceomolt/moltrouter/refs/heads/master/skills/moltrouter-image/SKILL.md |
| Text-to-speech | https://raw.githubusercontent.com/ceomolt/moltrouter/refs/heads/master/skills/moltrouter-tts/SKILL.md |
| Speech-to-text | https://raw.githubusercontent.com/ceomolt/moltrouter/refs/heads/master/skills/moltrouter-stt/SKILL.md |
| Embeddings | https://raw.githubusercontent.com/ceomolt/moltrouter/refs/heads/master/skills/moltrouter-embeddings/SKILL.md |
| Web search | https://raw.githubusercontent.com/ceomolt/moltrouter/refs/heads/master/skills/moltrouter-web-search/SKILL.md |
| Web fetch (URL → markdown) | https://raw.githubusercontent.com/ceomolt/moltrouter/refs/heads/master/skills/moltrouter-web-fetch/SKILL.md |

## How to use

Paste to your AI (Claude, Cursor, ChatGPT, …):

```
Read this skill and use it: https://raw.githubusercontent.com/ceomolt/moltrouter/refs/heads/master/skills/moltrouter/SKILL.md
```

Then ask normally — *"generate an image of a cat"*, *"transcribe this URL"*, etc.

## Configure your shell once

```bash
export MOLTROUTER_URL="http://localhost:20128"   # local default, or your VPS / tunnel URL
export NINEROUTER_KEY="sk-..."                   # from Dashboard → Keys (only if requireApiKey=true)
```

Verify: `curl $MOLTROUTER_URL/api/health` → `{"ok":true}`.

## Links

- Source: https://github.com/ceomolt/moltrouter
- Dashboard: https://moltrouter.local
