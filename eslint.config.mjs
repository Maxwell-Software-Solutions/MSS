import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  { ignores: ['**/.next/**', '**/node_modules/**'] },
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/explicit-function-return-type': ['warn', { allowExpressions: true }],
      '@typescript-eslint/consistent-type-imports': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'TSTypeReference[typeName.name="Record"][typeParameters.params.length=2] > TSTypeParameterInstantiation > TSTypeReference[typeName.name="string"]',
          message: 'Prefer more specific key types than string for Records when possible.',
        },
      ],
    },
  },
  {
    // next/link prefetches every link that comes near the screen; IntentLink waits for hover, touch or focus.
    // global-not-found.tsx renders outside the app and sets prefetch={false} on each link. HeroStage.tsx is the
    // protected hero: its two buttons keep prefetching /contact and /services as soon as they are on screen.
    ignores: ['src/app/components/IntentLink.tsx', 'src/app/global-not-found.tsx', 'src/app/components/hero/HeroStage.tsx'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'next/link',
              message:
                "Import Link from '@/app/components/IntentLink' (or use LocalLink): it prefetches on hover, touch or focus instead of whenever a link nears the screen.",
            },
          ],
        },
      ],
    },
  },
];

export default eslintConfig;
