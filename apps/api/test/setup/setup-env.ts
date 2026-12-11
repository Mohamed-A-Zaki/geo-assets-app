import { loadTestEnvironment } from './test-config.js';

// Runs before any test module (and therefore before the app data source) is imported.
loadTestEnvironment();
