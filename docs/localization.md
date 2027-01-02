# Localization

The Digimongo UI uses the same text-catalog approach as Into the Digital World.

## Structure

The language directory contains the domain text modules directly; do not add a `General` directory when it is the only grouping.

- `src/GameData/Texts/En/*.texts.ts` stores interface copy grouped by domain.
- `src/GameData/Texts/En/index.ts` exports the English catalog.
- `src/Helpers/Language/getTexts.helper.ts` resolves keys and replaces named placeholders.
- `src/Constants/Language.constants.ts` declares supported languages, the default language and date locales.
- `src/main.tsx` applies the selected language to the document's `lang`, page title and meta description before rendering.

## Usage

Components and hooks must use `getTexts` for all player-facing copy, including headings, buttons, accessible names, titles, placeholders, empty states and errors.

Use named placeholders instead of concatenating fragments of a sentence:

```tsx
getTexts('GAME_CAPTURE_SCREEN_LABEL', {
  '{{NAME}}': encounter.name
})
```

Use `getTextLocale()` for dates and other locale-sensitive formatting.

Species names, player-entered names and other domain data remain dynamic values rather than translation keys.

## Available languages

English (`en`) is currently the only supported language and the default. A new language must provide the same exported keys, be added to `SUPPORTED_LANGUAGES` and `TEXT_LOCALES`, and be registered in the translations map inside `getTexts.helper.ts`.

Do not add new user-facing string literals to components or hooks. Add the text to its language catalog first.
