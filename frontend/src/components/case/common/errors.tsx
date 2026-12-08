import type { ErrorState } from '@app/hooks/errors/types';
import { useTranslation } from '@app/language/use-translation';
import { ErrorSummary } from '@navikt/ds-react';

export const Errors = (props: ErrorState) => {
  const { error_messages } = useTranslation();

  if (Object.values(props).every((error) => error === undefined)) {
    return null;
  }

  const errors = Object.entries(props).map(([id, error]) => <ErrorItem key={id} id={id} error={error} />);

  return <ErrorSummary heading={error_messages.skjema.title}>{errors}</ErrorSummary>;
};

interface ErrorItemProps {
  id: string;
  error: string | { id: string; message: string }[] | undefined;
}

const ErrorItem = ({ id, error }: ErrorItemProps) => {
  const errorMessages = typeof error === 'string' ? [{ id: error, message: error }] : (error ?? []);

  return errorMessages.map((errorMessage) => (
    <ErrorSummary.Item key={errorMessage.id} href={`#${id}`}>
      {errorMessage.message}
    </ErrorSummary.Item>
  ));
};
