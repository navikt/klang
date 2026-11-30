import { mock } from 'bun:test';
import type { Logger } from '@app/logger';

const noop = () => undefined;
/** The logger returned by the mocked `getLogger` and `getTeamLogger`. */
export const testLogger: Logger = { debug: noop, info: noop, warn: noop, error: noop };

/**
 * Mocks every export of `@app/logger`.
 * Bun's module mocks leak between test files, so an incomplete mock breaks modules imported by later test files.
 */
export const mockLogger = () => {
  mock.module('@app/logger', () => ({
    getLogger: () => testLogger,
    getTeamLogger: () => testLogger,
    isSerializable: () => true,
  }));
};
