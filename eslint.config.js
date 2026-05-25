// @ts-check
const eslint = require('@eslint/js');
const {defineConfig} = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

const firebaseRulesPlugin = require('@firebase/eslint-plugin-security-rules');
const firebaseRulesConfig = (firebaseRulesPlugin.configs && firebaseRulesPlugin.configs['flat/recommended']) 
  ? firebaseRulesPlugin.configs['flat/recommended']
  : (firebaseRulesPlugin.configs && firebaseRulesPlugin.configs.recommended)
    ? { rules: firebaseRulesPlugin.configs.recommended.rules }
    : { rules: {} };

module.exports = defineConfig([
  {
    ignores: ['dist/**/*']
  },
  {
    files: ['firestore.rules'],
    plugins: {
      'bolt': firebaseRulesPlugin
    },
    rules: firebaseRulesConfig.rules
  },
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],
    },
  },
  {
    files: ['**/*.html'],
    extends: [
      angular.configs.templateRecommended,
      angular.configs.templateAccessibility,
    ],
    rules: {},
  }
]);
