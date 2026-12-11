import { FormFieldsIds } from '@app/components/case/common/form-fields-ids';
import {
  getMissingAttachments,
  getValidationReason,
  isValidationError,
  ValidationReason,
} from '@app/functions/is-api-error';
import { useTranslation } from '@app/language/use-translation';
import { AppEventEnum } from '@app/logging/action';
import { appEvent } from '@app/logging/logger';
import { useFinalizeCaseMutation } from '@app/redux-api/case/api';
import { type Attachment, CaseStatus, type CaseType } from '@app/redux-api/case/types';
import { Button } from '@navikt/ds-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';

interface Props {
  setError: (error: string | null) => void;
  status: CaseStatus;
  id: string;
  fritekst: string;
  type: CaseType;
  vedlegg: Attachment[];
}

export const FinalizeDigitalCase = ({ setError, status, id, fritekst, type, vedlegg }: Props) => {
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

      if (isValidationError(error)) {
        const missingAttachments = getMissingAttachments(error, vedlegg);
        const isFritekstOrVedleggMissing =
          getValidationReason(error, FormFieldsIds.FRITEKST) ===
          ValidationReason.REASON_OR_ATTACHMENT_MUST_BE_FILLED_OUT;

        if (missingAttachments.length > 0) {
          setError(missingAttachments.map(({ tittel }) => error_messages.attachment_missing(tittel)).join('\n'));
          setIsLoading(false);

          return;
        }

        if (isFritekstOrVedleggMissing) {
          setError(error_messages.skjema.vedleggEllerFritekstLoggedIn);
          setIsLoading(false);

          return;
        }
      }

      if (error !== undefined) {
        setError(errorTranslation[type]);
        setIsLoading(false);

        return;
      }

      appEvent(AppEventEnum.CASE_FINALIZE_DONE);
      navigate(NEXT_PAGE_URL);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError(errorTranslation[type]);
      }

      setIsLoading(false);
    }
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
