import type { Attachment } from '@app/redux-api/case/types';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

interface ApiError {
  status: number;
  data: ApiErrorData;
}

export interface ApiErrorData {
  status: number;
  detail: string;
  title: string;
}

export const isApiError = (error: unknown): error is ApiError => isError(error) && isApiErrorData(error.data);

export const isApiErrorData = (data: unknown): data is ApiErrorData =>
  data !== null &&
  typeof data === 'object' &&
  'status' in data &&
  Number.isInteger(data.status) &&
  'detail' in data &&
  typeof data.detail === 'string' &&
  'title' in data &&
  typeof data.title === 'string';

export const isError = (error: unknown): error is FetchBaseQueryError => {
  if (error !== null && typeof error === 'object') {
    if ('status' in error && (typeof error.status === 'string' || typeof error.status === 'number')) {
      return true;
    }
  }

  return false;
};

export enum ValidationReason {
  REASON_OR_ATTACHMENT_MUST_BE_FILLED_OUT = 'REASON_OR_ATTACHMENT_MUST_BE_FILLED_OUT',
  ATTACHMENT_MISSING = 'ATTACHMENT_MISSING',
}

interface InvalidProperty {
  field: string;
  reason: ValidationReason;
}

interface ValidationSection {
  section: string;
  properties: InvalidProperty[];
}

interface ValidationError extends ApiError {
  data: ApiErrorData & { sections: ValidationSection[] };
}

export const isValidationError = (error: unknown): error is ValidationError =>
  isApiError(error) && 'sections' in error.data && Array.isArray(error.data.sections);

export const getValidationReason = (error: unknown, field: string): ValidationReason | undefined => {
  if (!isValidationError(error)) {
    return undefined;
  }

  const invalidProperties = error.data.sections.flatMap(({ properties }) => properties);

  return invalidProperties.find((property) => property.field === field)?.reason;
};

export const getMissingAttachments = (error: unknown, attachments: Attachment[]): Attachment[] =>
  attachments.filter(({ id }) => getValidationReason(error, id) === ValidationReason.ATTACHMENT_MISSING);
