---
name: free-llm-apis
description: Trouver et configurer une API LLM gratuite (Groq, NVIDIA NIM, OpenRouter, Gemini, Cloudflare, SiliconFlow…) avec limites, fenêtres de contexte, URL de base et liens vers les clés. Pour « quelle API LLM gratuite utiliser », « brancher un modèle gratuit », « remplacer OpenAI par un modèle gratuit ».
---

# Free LLM APIs

Annuaire tiré de https://github.com/open-free-llm-api/awesome-freellm-apis (licence MIT, voir `LICENSE`), copié le 2026-12-07.

## Fichiers

- `references/providers.md` : annuaire complet (fournisseurs, modèles, limites, URL de base, liens des clés, exemples Python/JS/curl).
- `references/status.md` et `references/status.json` : état des fournisseurs au moment de la copie.
- `references/claude-code.md`, `cursor.md`, `codex.md` : configurations par outil.

## Méthode

1. Cerner le besoin : usage (chat, code, vision, embeddings), volume de requêtes, taille de contexte, carte bancaire acceptée ou non.
2. Chercher dans `references/providers.md` (Grep sur le nom du fournisseur ou du modèle plutôt que tout lire).
3. Proposer 1 à 3 options avec : URL de base, ID du modèle, limite gratuite, lien pour obtenir la clé.
4. Donner l'extrait de code avec le SDK OpenAI (tous ces fournisseurs exposent un endpoint compatible OpenAI). La clé va dans une variable d'environnement, jamais en dur dans le code.

## Points d'attention

- Les données datent de la copie : les offres gratuites changent souvent. Vérifier sur https://freellm.net ou la page du fournisseur avant de s'engager.
- Les endpoints listés sont compatibles OpenAI, pas Anthropic. Brancher Claude Code directement dessus via `ANTHROPIC_BASE_URL` (comme le suggère `claude-code.md`) ne marche en général pas sans passerelle de traduction (LiteLLM, Lapwing…).
- Pour mettre à jour : re-cloner le dépôt et recopier `README.md`, `STATUS.md`, `status.json` et `code-examples/`.
