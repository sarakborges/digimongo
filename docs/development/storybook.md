# Component Storybook

Storybook is the component workbench for the Digimongo frontend.

## Commands

- `npm run storybook`: start the local Storybook server.
- `npm run build-storybook`: build the static Storybook site.

## Story conventions

- Keep each story next to its component as `ComponentName.stories.tsx`.
- Use the real component export and its public props.
- Prefer representative domain fixtures over mocked replacement markup.
- Add stories for meaningful states such as empty, loading, error, selected, and disabled states where the component supports them.
- Use the global application styles and the compact 320 × 640 and 360 × 640 viewport presets for game UI.
- Components that require application services should use a Storybook decorator with isolated providers and deterministic fixture data.
