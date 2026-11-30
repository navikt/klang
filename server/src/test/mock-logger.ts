import { mock } from 'bun:test';

const noop = () => undefined;
const logger = { debug: noop, info: noop, warn: noop, error: noop };

/**
 * Mocks every export of `@app/logger`.
 * Bun's module mocks leak between test files, so an incomplete mock breaks modules imported by later test files.
 */
export const mockLogger = () => {
  mock.module('@app/logger', () => ({
    getLogger: () => logger,
    getTeamLogger: () => logger,
    isSerializable: () => true,
  }));
};
