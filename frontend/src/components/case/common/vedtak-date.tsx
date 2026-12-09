import { FormFieldsIds } from '@app/components/case/common/form-fields-ids';
import { FORMAT } from '@app/components/date-picker/constants';
import { DatePicker } from '@app/components/date-picker/date-picker';
import type { ISODate } from '@app/domain/date/date';
import { ENVIRONMENT } from '@app/environment/environment';
import { useTranslation } from '@app/language/use-translation';
import { CaseType } from '@app/redux-api/case/types';
import { ExclamationmarkTriangleFillIcon } from '@navikt/aksel-icons';
import { Button, InfoCard, VStack } from '@navikt/ds-react';
import { format, isEqual, parse } from 'date-fns';
import { useMemo, useState } from 'react';

interface VedtakDateProps {
  value: ISODate | null;
  type: CaseType;
  error: string | undefined;
  onChange: (value: ISODate | null) => void;
  disabled?: boolean;
}

export const VedtakDate = ({ value, type, error, onChange, disabled }: VedtakDateProps) => {
  const { skjema } = useTranslation();
  const [date, setDate] = useState<Date | null>(value === null ? null : parse(value, FORMAT, new Date()));

  const direkteAnkeWarning = useMemo(() => {
    if (date === null || date.getFullYear() < 2027) {
      return null;
    }

    if (type === CaseType.ANKE) {
      return (
        <InfoCard data-color="warning">
          <InfoCard.Message icon={<ExclamationmarkTriangleFillIcon aria-hidden />}>
            {skjema.begrunnelse.vedtak_date.anke_after_2027_warning}
            <Button as="a" href="https://trygderetten.no/">
              {skjema.begrunnelse.vedtak_date.send_to_trygderetten}
            </Button>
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
  }, [
    type,
    date,
    skjema.begrunnelse.vedtak_date.anke_after_2027_warning,
    skjema.begrunnelse.vedtak_date.ettersendelse_anke_after_2027_warning,
    skjema.begrunnelse.vedtak_date.send_to_trygderetten,
  ]);

  const onInternalChange = (newValue: Date | null) => {
    if (newValue === null && date === null) {
      return;
    }

    if (newValue !== null && date !== null && isEqual(newValue, date)) {
      return;
    }

    setDate(newValue);

    const formattedValue = newValue === null ? null : format(newValue, FORMAT);

    onChange(formattedValue);
  };

  return (
    <VStack gap="space-8">
      <DatePicker
        id={FormFieldsIds.VEDTAK_DATE}
        onChange={onInternalChange}
        error={error}
        value={date}
        label={skjema.begrunnelse.vedtak_date.title[type]}
        size="medium"
        disabled={disabled}
        toDate={TO_DATE}
      />
      {direkteAnkeWarning}
    </VStack>
  );
};

const TO_DATE = new Date();

// For testing purposes in dev/local
if (!ENVIRONMENT.isProduction) {
  TO_DATE.setFullYear(Math.max(new Date().getFullYear(), 2028));
}
