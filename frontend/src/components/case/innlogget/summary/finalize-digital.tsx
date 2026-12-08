import {
  getMissingAttachments,
  getVedtakDateErrorMessage,
  isCaseIsAtKaMissing,
  isFritekstOrVedleggMissing,
  isVedtakDateInvalid,
} from '@app/functions/is-api-error';
import { useTranslation } from '@app/language/use-translation';
import { AppEventEnum } from '@app/logging/action';
import { appEvent } from '@app/logging/logger';
import { useFinalizeCaseMutation } from '@app/redux-api/case/api';
import { type Attachment, CaseStatus, type CaseType } from '@app/redux-api/case/types';
import { Button } from '@navikt/ds-react';
import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';

interface Props {
  setErrors: (errors: string[]) => void;
  status: CaseStatus;
  id: string;
  fritekst: string;
  type: CaseType;
  vedlegg: Attachment[];
}

export const FinalizeDigitalCase = ({ setErrors, status, id, fritekst, type, vedlegg }: Props) => {
  const [finalizeKlage] = useFinalizeCaseMutation();
  const navigate = useNavigate();
  const { skjema, error_messages } = useTranslation();
  const [loading, setIsLoading] = useState<boolean>(false);

  const errorTranslation = skjema.summary.submit_error;
  const nextTranslation = skjema.summary.next;

  const submitForm = async (event: React.MouseEvent) => {
    event.preventDefault();

    appEvent(AppEventEnum.CASE_FINALIZE_CLICK);

    if (status === CaseStatus.DONE) {
      navigate(NEXT_PAGE_URL);

      return;
    }

    setIsLoading(true);

    try {
      const { error } = await finalizeKlage(id);

      if (error !== undefined) {
        setErrors(getErrorMessages(error));
        setIsLoading(false);

        return;
      }

      appEvent(AppEventEnum.CASE_FINALIZE_DONE);
      navigate(NEXT_PAGE_URL);
    } catch (e) {
      if (e instanceof Error) {
        setErrors([e.message]);
      } else {
        setErrors([errorTranslation[type]]);
      }

      setIsLoading(false);
    }
  };

  const getErrorMessages = (error: SerializedError | FetchBaseQueryError): string[] => {
    const messages: string[] = [];

    if (isVedtakDateInvalid(error)) {
      messages.push(getVedtakDateErrorMessage(type, error_messages.skjema));
    }

    if (isCaseIsAtKaMissing(error)) {
      messages.push(error_messages.skjema.case_is_at_ka);
    }

    if (isFritekstOrVedleggMissing(error)) {
      messages.push(error_messages.skjema.vedleggEllerFritekstLoggedIn);
    }

    const missingAttachments = getMissingAttachments(error, vedlegg);

    messages.push(...missingAttachments.map(({ tittel }) => error_messages.attachment_missing(tittel)));

    return messages.length === 0 ? [errorTranslation[type]] : messages;
  };

  return (
    <Button
      as={Link}
      to={NEXT_PAGE_URL}
      variant="primary"
      onClick={submitForm}
      disabled={loading || (fritekst.length === 0 && vedlegg.length === 0)}
      loading={loading}
    >
      {nextTranslation(status, type)}
    </Button>
  );
};

const NEXT_PAGE_URL = '../kvittering';
