import { AttachmentsSection } from '@app/components/attachments/attachments';
import { DigitalFormContainer } from '@app/components/case/common/digital/digital-form-container';
import { Errors } from '@app/components/case/common/errors';
import { EttersendelseKaEnhet } from '@app/components/case/common/ettersendelse-ka-enhet';
import { FormFieldsIds } from '@app/components/case/common/form-fields-ids';
import { DebouncedSaksnummer } from '@app/components/case/common/saksnummer';
import { VedtakDate } from '@app/components/case/common/vedtak-date';
import { BegrunnelseText } from '@app/components/case/innlogget/begrunnelse/begrunnelse-text';
import { SakenGjelderSummary } from '@app/components/case/innlogget/begrunnelse/saken-gjelder-summary';
import { SelectSakenGjelder } from '@app/components/case/innlogget/begrunnelse/select-saken-gjelder';
import { CaseLoader } from '@app/components/case/innlogget/loader';
import { DeleteCaseButton } from '@app/components/delete-case-button/delete-case-button';
import {
  getMissingAttachments,
  getVedtakDateErrorMessage,
  isApiError,
  isCaseIsAtKaMissing,
  isFritekstOrVedleggMissing,
  isVedtakDateInvalid,
} from '@app/functions/is-api-error';
import { isNotUndefined } from '@app/functions/is-not-type-guards';
import { redirectToNav } from '@app/functions/redirect-to-nav';
import { type ErrorState, INITIAL_ERRORS } from '@app/hooks/errors/types';
import { useUserRequired } from '@app/hooks/use-user';
import { useLanguage } from '@app/language/use-language';
import { useTranslation } from '@app/language/use-translation';
import { AppEventEnum } from '@app/logging/action';
import { appEvent } from '@app/logging/logger';
import {
  useDeleteAttachmentMutation,
  useDeleteCaseMutation,
  useResumeOrCreateCaseMutation,
  useUpdateCaseMutation,
  useValidateCaseMutation,
} from '@app/redux-api/case/api';
import { type Case, CaseStatus, CaseType, type UpdateCaseFields } from '@app/redux-api/case/types';
import { CenteredContainer } from '@app/styled-components/common';
import { ExclamationmarkTriangleFillIcon } from '@navikt/aksel-icons';
import { BodyLong, Button, Fieldset, GuidePanel, InfoCard, Loader, LocalAlert, VStack } from '@navikt/ds-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';

export const CaseBegrunnelsePage = () => <CaseLoader Component={RenderCasebegrunnelsePage} />;

interface Props {
  data: Case;
}

const RenderCasebegrunnelsePage = ({ data }: Props) => {
  const navigate = useNavigate();
  const language = useLanguage();
  const { data: user } = useUserRequired();

  const { skjema, error_messages, common } = useTranslation();

  const [updateCase, { isError, reset, error }] = useUpdateCaseMutation({ fixedCacheKey: data.id });
  const [deleteAttachment] = useDeleteAttachmentMutation();
  const [deleteCase, { isLoading }] = useDeleteCaseMutation();
  const [, { isLoading: creatingOrResuming }] = useResumeOrCreateCaseMutation({
    fixedCacheKey: user?.folkeregisteridentifikator.identifikasjonsnummer,
  });
  const [validateCase] = useValidateCaseMutation();

  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [isValid, setIsValid] = useState(ValidationStatus.NOT_VALIDATED);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Reset errors and validation when language changes.
  useEffect(() => {
    setErrors(INITIAL_ERRORS);
    setIsValid(ValidationStatus.NOT_VALIDATED);
  }, [language]);

  useEffect(() => {
    if (data.status !== CaseStatus.DRAFT) {
      navigate(NEXT_PAGE_URL, { replace: true });
    }
  }, [data, navigate]);

  const isSent = (isApiError(error) && error.status === 409) || data.finalizedDate !== null;

  const submitKlage = async (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    event.preventDefault();

    appEvent(AppEventEnum.CASE_SUBMIT);

    const { error: validationError } = await validateCase(data.id);

    const caseIsAtKaError = isCaseIsAtKaMissing(validationError) ? error_messages.skjema.case_is_at_ka : undefined;

    const vedtakDateError = isVedtakDateInvalid(validationError)
      ? getVedtakDateErrorMessage(data.type, error_messages.skjema)
      : undefined;

    const fritekstOrVedleggError = isFritekstOrVedleggMissing(validationError)
      ? error_messages.skjema.vedleggEllerFritekstLoggedIn
      : undefined;

    const missingAttachments = getMissingAttachments(validationError, data.vedlegg);
    const vedleggErrors =
      missingAttachments.length === 0
        ? undefined
        : missingAttachments.map(({ id, tittel }) => ({ id, message: error_messages.attachment_missing(tittel) }));

    const _errors: ErrorState = {
      ...INITIAL_ERRORS,
      [FormFieldsIds.VEDTAK_DATE]: vedtakDateError,
      [FormFieldsIds.CASE_IS_AT_KA]: caseIsAtKaError,
      [FormFieldsIds.FRITEKST_ELLER_VEDLEGG]: fritekstOrVedleggError,
      [FormFieldsIds.VEDLEGG]: vedleggErrors,
    };

    const _isValid = validationError === undefined;

    setErrors(_errors);
    setIsValid(_isValid ? ValidationStatus.VALID : ValidationStatus.INVALID);

    if (!_isValid) {
      appEvent(AppEventEnum.CASE_INVALID);

      return;
    }

    appEvent(AppEventEnum.CASE_VALID);

    navigate(NEXT_PAGE_URL);
  };

  const hasFieldErrors = Object.values(errors).some(isNotUndefined);

  const deleteAndReturn = () => deleteCase(data.id).then(redirectToNav);

  const { title_fragment, page_title } = skjema.common;

  const isEttersendelseKlage = data.type === CaseType.ETTERSENDELSE_KLAGE;

  const onChange = useCallback(
    async <T extends keyof UpdateCaseFields>(key: T, value: UpdateCaseFields[T]) => {
      await updateCase({ key, value, id: data.id });
    },
    [data.id, updateCase],
  );

  return (
    <DigitalFormContainer
      activeStep={1}
      isValid={isValid === ValidationStatus.VALID}
      case={data}
      page_title={page_title[data.type]}
      steps={skjema.steps[data.type]}
      innsendingsytelse={data.innsendingsytelse}
      title_fragment={title_fragment[data.type]}
    >
      <GuidePanel>
        <BodyLong>{skjema.employer_info[data.type]}</BodyLong>
      </GuidePanel>

      {creatingOrResuming ? <Loader size="3xlarge" className="fixed inset-0 z-10 m-auto" /> : null}

      <VStack
        inert={creatingOrResuming}
        aria-busy={creatingOrResuming}
        className={creatingOrResuming ? 'opacity-50 blur-sm transition' : 'transition'}
        gap="space-32"
      >
        <SelectSakenGjelder case={data} />

        <SakenGjelderSummary fullmaktsgivere={data.fullmaktsgivere} sakenGjelder={data.sakenGjelder} />

        <VedtakDate
          value={data.vedtakDate}
          error={errors[FormFieldsIds.VEDTAK_DATE]}
          type={data.type}
          onChange={(vedtakDate) => onChange('vedtakDate', vedtakDate)}
          disabled={isSent}
        />

        {isEttersendelseKlage ? (
          <EttersendelseKaEnhet
            caseIsAtKA={data.caseIsAtKA}
            onIsAtKaChange={(caseIsAtKA) => onChange('caseIsAtKA', caseIsAtKA)}
            error={errors[FormFieldsIds.CASE_IS_AT_KA]}
            disabled={isSent}
          />
        ) : null}

        <DebouncedSaksnummer
          value={data.userSaksnummer}
          internalSaksnummer={data.internalSaksnummer}
          onChange={(userSaksnummer) => onChange('userSaksnummer', userSaksnummer)}
          error={errors[FormFieldsIds.SAKSNUMMER]}
          isError={isError}
          resetError={reset}
          disabled={isSent}
        />
        <VStack
          as={Fieldset}
          id={FormFieldsIds.FRITEKST_ELLER_VEDLEGG}
          legend={skjema.begrunnelse.begrunnelse_og_vedlegg}
          hideLegend
          gap="space-32"
        >
          <BegrunnelseText
            caseId={data.id}
            value={data.fritekst}
            type={data.type}
            description={skjema.begrunnelse.begrunnelse_text.description[data.type]}
            placeholder={skjema.begrunnelse.begrunnelse_text.placeholder[data.type]}
            label={skjema.begrunnelse.begrunnelse_text.title[data.type]}
            error={errors[FormFieldsIds.FRITEKST_ELLER_VEDLEGG]}
            modified={data.modifiedByUser}
            disabled={isSent}
          />
          <AttachmentsSection
            attachments={data.vedlegg}
            caseId={data.id}
            onDelete={deleteAttachment}
            error={
              errors[FormFieldsIds.VEDLEGG] === undefined
                ? errors[FormFieldsIds.FRITEKST_ELLER_VEDLEGG]
                : errors[FormFieldsIds.VEDLEGG]
            }
            isSent={isSent}
          />
        </VStack>

        <Errors {...errors} />
        {isValid === ValidationStatus.INVALID && !hasFieldErrors ? <GenericError error={common.generic_error} /> : null}

        <CenteredContainer>
          {isSent ? null : (
            <DeleteCaseButton
              isLoading={isLoading}
              onDelete={deleteAndReturn}
              title={skjema.begrunnelse.delete_title[data.type]}
            />
          )}

          <Next type={data.type} vedtakDate={data.vedtakDate} submitKlage={submitKlage} />
        </CenteredContainer>
      </VStack>
    </DigitalFormContainer>
  );
};

const NEXT_PAGE_URL = '../oppsummering';

enum ValidationStatus {
  NOT_VALIDATED = 'NOT_VALIDATED',
  VALID = 'VALID',
  INVALID = 'INVALID',
}

const GenericError = ({ error }: { error: string | null }) => {
  if (error === null) {
    return null;
  }

  return (
    <LocalAlert status="error">
      <LocalAlert.Header>
        <LocalAlert.Title>{error}</LocalAlert.Title>
      </LocalAlert.Header>
    </LocalAlert>
  );
};

const Next = ({
  type,
  vedtakDate,
  submitKlage,
}: {
  type: CaseType;
  vedtakDate: string | null;
  submitKlage: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) => {
  const { skjema } = useTranslation();
  const { data: user } = useUserRequired();

  if (vedtakDate === null || new Date(vedtakDate).getFullYear() < 2027) {
    return (
      <Button as={Link} variant="primary" onClick={submitKlage} to={NEXT_PAGE_URL} disabled={user === undefined}>
        {skjema.begrunnelse.next_button}
      </Button>
    );
  }

  if (type === CaseType.ANKE) {
    return (
      <InfoCard data-color="warning">
        <InfoCard.Message icon={<ExclamationmarkTriangleFillIcon aria-hidden />}>
          {skjema.begrunnelse.vedtak_date.anke_after_2027_warning}
        </InfoCard.Message>
      </InfoCard>
    );
  }

  if (type === CaseType.ETTERSENDELSE_ANKE) {
    return (
      <InfoCard data-color="warning">
        <InfoCard.Message icon={<ExclamationmarkTriangleFillIcon aria-hidden />}>
          {skjema.begrunnelse.vedtak_date.ettersendelse_anke_after_2027_warning}
        </InfoCard.Message>
      </InfoCard>
    );
  }

  return null;
};
