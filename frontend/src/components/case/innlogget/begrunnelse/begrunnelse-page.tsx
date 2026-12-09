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
import { isApiError } from '@app/functions/is-api-error';
import { redirectToNav } from '@app/functions/redirect-to-nav';
import { INITIAL_ERRORS } from '@app/hooks/errors/types';
import { useCaseErrors } from '@app/hooks/errors/use-case-errors';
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
} from '@app/redux-api/case/api';
import { type Case, CaseStatus, CaseType, type UpdateCaseFields } from '@app/redux-api/case/types';
import { CenteredContainer } from '@app/styled-components/common';
import { ExclamationmarkTriangleFillIcon } from '@navikt/aksel-icons';
import { BodyLong, Button, GuidePanel, InfoCard, Loader, VStack } from '@navikt/ds-react';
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

  const { skjema } = useTranslation();

  const [updateCase, { isError, reset, error }] = useUpdateCaseMutation({ fixedCacheKey: data.id });
  const [deleteAttachment] = useDeleteAttachmentMutation();
  const [deleteCase, { isLoading }] = useDeleteCaseMutation();
  const [, { isLoading: creatingOrResuming }] = useResumeOrCreateCaseMutation({
    fixedCacheKey: user?.folkeregisteridentifikator.identifikasjonsnummer,
  });
  const validate = useCaseErrors(data.type);

  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [isValid, setIsValid] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Reset errors and validation when language changes.
  useEffect(() => {
    setErrors(INITIAL_ERRORS);
    setIsValid(false);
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

    const [_isValid, _errors] = validate(data);

    setErrors(_errors);
    setIsValid(_isValid);

    if (!_isValid) {
      appEvent(AppEventEnum.CASE_INVALID);

      return;
    }

    appEvent(AppEventEnum.CASE_VALID);

    navigate(NEXT_PAGE_URL);
  };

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
      isValid={isValid}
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

        <BegrunnelseText
          caseId={data.id}
          value={data.fritekst}
          type={data.type}
          description={skjema.begrunnelse.begrunnelse_text.description[data.type]}
          placeholder={skjema.begrunnelse.begrunnelse_text.placeholder[data.type]}
          label={skjema.begrunnelse.begrunnelse_text.title[data.type]}
          error={errors[FormFieldsIds.FRITEKST]}
          modified={data.modifiedByUser}
          disabled={isSent}
        />

        <AttachmentsSection
          attachments={data.vedlegg}
          caseId={data.id}
          onDelete={deleteAttachment}
          error={errors[FormFieldsIds.VEDLEGG]}
          isSent={isSent}
        />

        <Errors {...errors} />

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
