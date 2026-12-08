import { PRETTY_FORMAT } from '@app/components/date-picker/constants';
import { ExternalLink } from '@app/components/link/external-link';
import { MAX_FILENAME_LENGTH, MAX_SIZE_UPLOAD_MIB_SINGLE, MAX_SIZE_UPLOAD_MIB_TOTAL } from '@app/constants';
import type { Innsendingsytelse } from '@app/innsendingsytelser/innsendingsytelser';
import { ErrorMessageKeys } from '@app/language/error-messages';
import type { Translations } from '@app/language/nb';
import { CaseStatus, CaseType, getEttersendelsePath, Reason } from '@app/redux-api/case/types';
import { Link } from '@navikt/ds-react';
import { format } from 'date-fns';
import { Link as ReactRouterLink } from 'react-router';

export const nn: Translations = {
  skjema: {
    steps: {
      [CaseType.KLAGE]: ['Grunngiving', 'Oppsummering', 'Innsending'],
      [CaseType.ANKE]: ['Grunngiving', 'Oppsummering', 'Innsending'],
      [CaseType.ETTERSENDELSE_KLAGE]: ['Ettersending', 'Oppsummering', 'Innsending'],
      [CaseType.ETTERSENDELSE_ANKE]: ['Ettersending', 'Oppsummering', 'Innsending'],
    },
    employer_info: {
      [CaseType.KLAGE]:
        'Er du fullmektig utan registrert fullmakt i Navs fullmaktsløysing, advokat eller arbeidsgivar som klagar, må du sende klaga i posten. Oppgi fødselsnummer eller D-nummer til personen vedtaket gjeld, skriv ut klaga og signer ho som fullmektig eller arbeidsgivar.',
      [CaseType.ANKE]:
        'Er du fullmektig utan registrert fullmakt i Navs fullmaktsløysing, advokat eller arbeidsgivar som ankar, må du sende anka i posten. Oppgi fødselsnummer eller D-nummer til personen vedtaket gjeld, skriv ut anka og signer ho som fullmektig eller arbeidsgivar.',
      [CaseType.ETTERSENDELSE_KLAGE]:
        'Er du fullmektig utan registrert fullmakt i Navs fullmaktsløysing, advokat eller arbeidsgivar som ettersender dokumentasjon til klaga, må du sende dokumentasjonen i posten. Oppgi fødselsnummer eller D-nummer til personen vedtaket gjeld, skriv ut dokumentasjonen og signer den som fullmektig eller arbeidsgivar.',
      [CaseType.ETTERSENDELSE_ANKE]:
        'Er du fullmektig utan registrert fullmakt i Navs fullmaktsløysing, advokat eller arbeidsgivar som ettersender dokumentasjon til anka, må du sende dokumentasjonen i posten. Oppgi fødselsnummer eller D-nummer til personen vedtaket gjeld, skriv ut dokumentasjonen og signer den som fullmektig eller arbeidsgivar.',
    },
    common: {
      title_fragment: {
        [CaseType.KLAGE]: 'klage',
        [CaseType.ANKE]: 'anke',
        [CaseType.ETTERSENDELSE_KLAGE]: 'ettersending for klage',
        [CaseType.ETTERSENDELSE_ANKE]: 'ettersending for anke',
      },
      page_title: {
        [CaseType.KLAGE]: 'Klage på vedtak',
        [CaseType.ANKE]: 'Anke på vedtak',
        [CaseType.ETTERSENDELSE_KLAGE]: 'Ettersend dokumentasjon til klage',
        [CaseType.ETTERSENDELSE_ANKE]: 'Ettersend dokumentasjon til anke',
      },
    },
    begrunnelse: {
      begrunnelse_og_vedlegg: 'Grunngiving og vedlegg',
      loggedOutModal: {
        loggedOut: 'Du ser ut til å ha vorte logga ut',
        login: 'Vil du prøva å logga inn igjen?',
        yes: 'Ja',
        logout: 'Logg ut',
      },
      case_done_modal: {
        title: {
          [CaseType.KLAGE]: 'Klaga er allereie send inn',
          [CaseType.ANKE]: 'Anka er allereie send inn',
          [CaseType.ETTERSENDELSE_KLAGE]: 'Ettersendinga er allereie send inn',
          [CaseType.ETTERSENDELSE_ANKE]: 'Ettersendinga er allereie send inn',
        },
        message: {
          [CaseType.KLAGE]: (
            <span>
              Klaga di er allereie send inn. Du kan sjå kvitteringa <Link href="./kvittering">her</Link>.
            </span>
          ),
          [CaseType.ANKE]: (
            <span>
              Anka di er allereie send inn. Du kan sjå kvitteringa <Link href="./kvittering">her</Link>.
            </span>
          ),
          [CaseType.ETTERSENDELSE_KLAGE]: (
            <span>
              Ettersendinga di er allereie send inn. Du kan sjå kvitteringa <Link href="./kvittering">her</Link>.
            </span>
          ),
          [CaseType.ETTERSENDELSE_ANKE]: (
            <span>
              Ettersendinga di er allereie send inn. Du kan sjå kvitteringa <Link href="./kvittering">her</Link>.
            </span>
          ),
        },
      },
      autosave: {
        tooltip: 'Vi lagrar endringane dine automatisk.',
        saved: 'Sist lagra',
        failed: 'Klarte ikkje å lagre',
      },
      attachments: {
        clear_errors: 'Fjern feilmeldingar',
        title: 'Vedlegg',
        upload_button_text: 'Last opp nytt vedlegg',
        description: 'Har du informasjon du ønsker å leggje ved, lastar du det opp her.',
        supported_types: [
          <span key="1">Filtyper som støttast: </span>,
          <span key="2">
            <b>PNG</b>
          </span>,
          <span key="3">, </span>,
          <span key="4">
            <b>JPEG</b>
          </span>,
          <span key="5"> og </span>,
          <span key="6">
            <b>PDF</b>
          </span>,
          <span key="7">.</span>,
        ],
        size_limit: `Filstorleiken kan ikkje vere større enn ${MAX_SIZE_UPLOAD_MIB_SINGLE} MB, og den total storleiken av alle vedlegg kan ikkje vere større enn ${MAX_SIZE_UPLOAD_MIB_TOTAL} MB.`,
      },
      saksnummer: {
        title: 'Saksnummer (valfritt)',
        internalTitle: 'Saksnummer',
        change: 'Endre',
      },
      reasons: {
        title: {
          [CaseType.KLAGE]: 'Kva gjeld klaga? (valfritt)',
        },
        texts: {
          [Reason.AVSLAG_PAA_SOKNAD]: 'Eg har fått avslag på søknaden min',
          [Reason.FOR_LITE_UTBETALT]: 'Eg har fått for lite utbetalt',
          [Reason.UENIG_I_NOE_ANNET]: 'Eg er ueinig i noko anna i vedtaket mitt',
          [Reason.UENIG_I_VEDTAK_OM_TILBAKEBETALING]: 'Eg er ueinig i vedtaket om tilbakebetaling',
        },
      },
      vedtak_date: {
        title: {
          [CaseType.KLAGE]: 'Vedtaksdato (valfritt)',
          [CaseType.ANKE]: 'Dato for klagevedtaket frå Klageinstans',
          [CaseType.ETTERSENDELSE_KLAGE]: 'Vedtaksdato (valfritt)',
          [CaseType.ETTERSENDELSE_ANKE]: 'Dato for klagevedtaket frå Klageinstans',
        },
        anke_after_2027_warning:
          'Anke på vedtak datert 1. januar 2027 eller seinare skal sendast direkte til Trygderetten.',
        ettersendelse_anke_after_2027_warning: (
          <>
            Viss du vil ettersende dokumentasjon i ei anke som gjeld eit vedtak frå Klageinstans datert 1. januar 2027
            eller seinare, må du ettersende dokumentasjonen direkte til Trygderetten. Du finn informasjon om korleis du
            ettersender dokumentasjon hos <a href="https://trygderetten.no/">Trygderetten</a>.
          </>
        ),
        send_to_trygderetten: 'Send anke til Trygderetten',
      },
      klageenhet: {
        radio_title:
          'Har du motteke eit brev frå Klageinstans eller ei anna eining i Nav om at saka di er sendt til Klageinstans?',
      },
      begrunnelse_text: {
        title: {
          [CaseType.KLAGE]: 'Kvifor er du ueinig?',
          [CaseType.ANKE]: 'Kvifor er du ueinig i klagevedtaket?',
          [CaseType.ETTERSENDELSE_KLAGE]: 'Har du noko å leggje til? (valfritt)',
          [CaseType.ETTERSENDELSE_ANKE]: 'Har du noko å leggje til? (valfritt)',
        },
        description: {
          [CaseType.KLAGE]:
            'Forklar med dine eigne ord kva som gjer at du er ueinig og kva du ønskjer vert endra. Legg ved dokument som kan vise Nav kvifor du er ueinig.',
          [CaseType.ANKE]:
            'Forklar med dine eigne ord kva som gjer at du er ueinig i klagevedtaket og kva du ønskjer vert endra. Legg ved eventuelle dokument du ønskjer skal følgje saka di til Trygderetten.',
          [CaseType.ETTERSENDELSE_KLAGE]: 'Om du har noko du ønskjer å leggje til, kan du skrive det her.',
          [CaseType.ETTERSENDELSE_ANKE]: 'Om du har noko du ønskjer å leggje til, kan du skrive det her.',
        },
        placeholder: {
          [CaseType.KLAGE]: 'Forklar her',
          [CaseType.ANKE]: 'Forklar her',
          [CaseType.ETTERSENDELSE_KLAGE]: 'Skriv her',
          [CaseType.ETTERSENDELSE_ANKE]: 'Skriv her',
        },
      },
      next_button: 'Gå vidare',
      delete_title: {
        [CaseType.KLAGE]: 'Slett klaga og gå tilbake til hovudsida',
        [CaseType.ANKE]: 'Slett anka og gå tilbake til hovudsida',
        [CaseType.ETTERSENDELSE_KLAGE]: 'Slett ettersendinga og gå tilbake til hovudsida',
        [CaseType.ETTERSENDELSE_ANKE]: 'Slett ettersendinga og gå tilbake til hovudsida',
      },
      errors: {
        finished: {
          [CaseType.KLAGE]: 'Klaga er allereie sendt inn',
          [CaseType.ANKE]: 'Anka er allereie sendt inn',
          [CaseType.ETTERSENDELSE_KLAGE]: 'Ettersendinga er allereie sendt inn',
          [CaseType.ETTERSENDELSE_ANKE]: 'Ettersendinga er allereie sendt inn',
        },
      },
      fullmakt: {
        saken_gjelder: 'Saka gjeld',
        fullmakt: 'Fullmakt',
        fetch_user_error: 'Feil ved henting av brukar',
        set_saken_gjelder_error: 'Ukjent feil ved val av kven saka gjeld',
        me: 'Meg sjølv',
      },
    },
    summary: {
      title: {
        logged_in: 'Sjå over før du sender inn',
        not_logged_in: 'Sjå over',
      },
      error_title: 'Du må gå tilbake og rette desse feila før du kan sende inn',
      submit_error: {
        [CaseType.KLAGE]: 'Klarte ikkje å sende inn klaga. Ukjent feil.',
        [CaseType.ANKE]: 'Klarte ikkje å sende inn anka. Ukjent feil.',
        [CaseType.ETTERSENDELSE_KLAGE]: 'Klarte ikkje å sende inn ettersendinga. Ukjent feil.',
        [CaseType.ETTERSENDELSE_ANKE]: 'Klarte ikkje å sende inn ettersendinga. Ukjent feil.',
      },
      sections: {
        person: {
          title: <>Personopplysningar</>,
          info_from: 'Henta frå Folkeregisteret og Kontakt- og reserverasjonsregisteret.',
        },
        case: {
          title: 'Opplysningar frå saka',
          vedtak: {
            [CaseType.KLAGE]: 'Vedtaksdato',
            [CaseType.ANKE]: 'Dato for klagevedtaket frå Klageinstans',
            [CaseType.ETTERSENDELSE_KLAGE]: 'Vedtaksdato',
            [CaseType.ETTERSENDELSE_ANKE]: 'Dato for klagevedtaket frå Klageinstans',
          },
          saksnummer: 'Saksnummer',
          from_system: 'Henta frå internt system',
        },
        begrunnelse: {
          title: {
            [CaseType.KLAGE]: 'Grunngiving i klaga di',
            [CaseType.ANKE]: 'Grunngiving i anka di',
            [CaseType.ETTERSENDELSE_KLAGE]: 'Ettersendinga di',
            [CaseType.ETTERSENDELSE_ANKE]: 'Ettersendinga di',
          },
          what: {
            [CaseType.KLAGE]: 'Kva gjeld klaga?',
            [CaseType.ANKE]: 'Kva gjeld anka?',
            [CaseType.ETTERSENDELSE_KLAGE]: 'Kva gjeld ettersendinga?',
            [CaseType.ETTERSENDELSE_ANKE]: 'Kva gjeld ettersendinga?',
          },
          why: {
            [CaseType.KLAGE]: 'Kvifor er du ueinig?',
            [CaseType.ANKE]: 'Kvifor er du ueinig i klagevedtaket?',
            [CaseType.ETTERSENDELSE_KLAGE]: 'Har du noko å leggje til?',
            [CaseType.ETTERSENDELSE_ANKE]: 'Har du noko å leggje til?',
          },
          documents: 'Vedlagte dokument',
        },
        login: {
          notice: {
            [CaseType.KLAGE]:
              'Du kan framleis logge inn dersom du klagar på vegner av deg sjølv eller på vegner av nokon med registrert fullmakt i Navs fullmaktsløysing. Då kan du sende inn klaga digitalt.',
            [CaseType.ANKE]:
              'Du kan framleis logge inn dersom du ankar på vegner av deg sjølv eller på vegner av nokon med registrert fullmakt i Navs fullmaktsløysing. Då kan du sende inn anka digitalt.',
            [CaseType.ETTERSENDELSE_KLAGE]:
              'Du kan framleis logge inn dersom du ettersender dokumentasjon for deg sjølv eller på vegner av nokon med registrert fullmakt i Navs fullmaktsløysing. Då kan du ettersende dokumentasjonen digitalt.',
            [CaseType.ETTERSENDELSE_ANKE]:
              'Du kan framleis logge inn dersom du ettersender dokumentasjon for deg sjølv eller på vegner av nokon med registrert fullmakt i Navs fullmaktsløysing. Då kan du ettersende dokumentasjonen digitalt.',
          },
          employer_notice: {
            [CaseType.KLAGE]:
              'Er du fullmektig utan registrert fullmakt, advokat eller arbeidsgivar som klagar, må du skrive ut klaga, signere ho og sende ho i posten.',
            [CaseType.ANKE]:
              'Er du fullmektig utan registrert fullmakt, advokat eller arbeidsgivar som ankar, må du skrive ut anka, signere ho og sende ho i posten.',
            [CaseType.ETTERSENDELSE_KLAGE]:
              'Er du fullmektig utan registrert fullmakt, advokat eller arbeidsgivar som ettersender dokumentasjon til klaga, må du skrive ut dokumentasjonen, signere den og sende den i posten.',
            [CaseType.ETTERSENDELSE_ANKE]:
              'Er du fullmektig utan registrert fullmakt, advokat eller arbeidsgivar som ettersender dokumentasjon til anka, må du skrive ut dokumentasjonen, signere den og sende den i posten.',
          },
          action: 'Logg inn',
        },
        confirm: {
          legend: 'Bekreftelse - sende sjølv i posten',
          label: {
            [CaseType.KLAGE]: 'Eg forstår at eg sjølv må skrive ut klaga og sende klaga i posten sjølv.',
            [CaseType.ANKE]: 'Eg forstår at eg sjølv må skrive ut anka og sende anka i posten sjølv.',
            [CaseType.ETTERSENDELSE_KLAGE]:
              'Eg forstår at eg sjølv må skrive ut og sende ettersendinga i posten sjølv.',
            [CaseType.ETTERSENDELSE_ANKE]: 'Eg forstår at eg sjølv må skrive ut og sende ettersendinga i posten sjølv.',
          },
          error: {
            [CaseType.KLAGE]: 'Du må bekrefte at du ønsker å skrive ut og sende klaga i posten sjølv.',
            [CaseType.ANKE]: 'Du må bekrefte at du ønsker å skrive ut og sende anka i posten sjølv.',
            [CaseType.ETTERSENDELSE_KLAGE]:
              'Du må bekrefte at du ønsker å skrive ut og sende ettersendinga i posten sjølv.',
            [CaseType.ETTERSENDELSE_ANKE]:
              'Du må bekrefte at du ønsker å skrive ut og sende ettersendinga i posten sjølv.',
          },
        },
      },
      next: (status: CaseStatus, type: CaseType): string =>
        status === CaseStatus.DRAFT ? 'Send inn' : `Sjå innsendt ${CASE_TYPE_NAMES_LOWER_CASE_NN[type]}`,
      post_link: 'Last ned om du heller ønskjer å sende i posten',
      documents: 'Vedlagde dokument',
      kvitteringInfo: {
        [CaseType.KLAGE]:
          'Du skal få ei kvitteringsside når klaga er sendt inn. Dersom du ikkje får opp ei kvitteringsside til slutt, har du ikkje sendt inn klaga og må sende inn på nytt.',
        [CaseType.ANKE]:
          'Du skal få ei kvitteringsside når anka er sendt inn. Dersom du ikkje får opp ei kvitteringsside til slutt, har du ikkje sendt inn anka og må sende inn på nytt.',
        [CaseType.ETTERSENDELSE_KLAGE]:
          'Du skal få ei kvitteringsside når ettersendinga er sendt inn. Dersom du ikkje får opp ei kvitteringsside til slutt, har du ikkje sendt inn ettersendinga og må sende inn på nytt.',
        [CaseType.ETTERSENDELSE_ANKE]:
          'Du skal få ei kvitteringsside når ettersendinga er sendt inn. Dersom du ikkje får opp ei kvitteringsside til slutt, har du ikkje sendt inn ettersendinga og må sende inn på nytt.',
      },
    },
    kvittering: {
      title: {
        [CaseType.KLAGE]: 'Kvittering for innsendt klage',
        [CaseType.ANKE]: 'Kvittering for innsendt anke',
        [CaseType.ETTERSENDELSE_KLAGE]: 'Kvittering for ettersending til klage',
        [CaseType.ETTERSENDELSE_ANKE]: 'Kvittering for ettersending til anke',
      },
      download: {
        [CaseType.KLAGE]: 'Sjå og last ned klaga di',
        [CaseType.ANKE]: 'Sjå og last ned anka di',
        [CaseType.ETTERSENDELSE_KLAGE]: 'Sjå og last ned den ettersendte dokumentasjonen din',
        [CaseType.ETTERSENDELSE_ANKE]: 'Sjå og last ned den ettersendte dokumentasjonen din',
      },
      sent: 'Sendt inn',
      general_info: {
        title: 'No er resten vårt ansvar',
        description: (type: CaseType, ytelse: Innsendingsytelse) => [
          'Du treng ikkje å gjere noko meir. Vi tek kontakt med deg om det er noko vi lurer på, eller om vi treng fleire opplysningar frå deg. Om du har gløymt å sende inn dokumentasjon til saka di, kan du framleis ',
          <Link key="internal" to={`/nb/${getEttersendelsePath(type)}/${ytelse.toLowerCase()}`} as={ReactRouterLink}>
            ettersende dokumentasjon
          </Link>,
          '. Kjem du på noko du har gløymt seinare, kan du gå via ',
          <ExternalLink key="external" href="https://www.nav.no/klage/nn" inline openInSameWindow>
            nav.no/klage
          </ExternalLink>,
          ' ved å trykke på "Ettersend dokumentasjon" for den saka det gjeld.',
        ],
      },
      read_more: [
        <span key="1">Du kan lese meir om korleis vi behandlar saka di vidare på våre </span>,
        <span key="2">
          <ExternalLink key="tema" href="https://www.nav.no/klagerettigheter/nn" inline>
            temasider om klage og anke
          </ExternalLink>
        </span>,
        <span key="3">.</span>,
      ],
      loading: {
        title: {
          [CaseType.KLAGE]: 'Sender inn klaga ...',
          [CaseType.ANKE]: 'Sender inn anka ...',
          [CaseType.ETTERSENDELSE_KLAGE]: 'Sender inn dokumentasjon ...',
          [CaseType.ETTERSENDELSE_ANKE]: 'Sender inn dokumentasjon ...',
        },
        still_working: 'Jobbar framleis ...',
      },
      see_estimate: [
        <span key="1">Du kan sjå </span>,
        <span key="2">
          <ExternalLink key="saksbehandlingstid" href="https://www.nav.no/saksbehandlingstider/nn" inline>
            forventa saksbehandlingstid for klage og anke
          </ExternalLink>
        </span>,
        <span key="3"> i eigen oversikt.</span>,
      ],
    },
  },
  innsending: {
    title: 'Kva gjer du no?',
    steg: {
      [CaseType.KLAGE]: [
        'Skriv ut klaga. Ved utskrift kjem det med ei framside som Nav har laga for deg. Denne skal ligge øvst. Følg oppskrifta på framsida.',
        'Skriv under på framsida og siste side i klaga.',
        'Legg ved vedlegga.',
        'Send i posten til ',
      ],
      [CaseType.ANKE]: [
        'Skriv ut anka. Ved utskrift kjem det med ei framside som Nav har laga for deg. Denne skal ligge øvst. Følg oppskrifta på framsida.',
        'Skriv under på framsida og siste side i anka.',
        'Legg ved vedlegga.',
        'Send i posten til ',
      ],
      [CaseType.ETTERSENDELSE_KLAGE]: [
        'Skriv ut dokumentasjonen. Ved utskrift kjem det med ei framside som Nav har laga for deg. Denne skal ligge øvst. Følg oppskrifta på framsida.',
        'Skriv under på framsida og siste side i dokumentasjonen.',
        'Legg ved vedlegga.',
        'Send i posten til ',
      ],
      [CaseType.ETTERSENDELSE_ANKE]: [
        'Skriv ut dokumentasjonen. Ved utskrift kjem det med ei framside som Nav har laga for deg. Denne skal ligge øvst. Følg oppskrifta på framsida.',
        'Skriv under på framsida og siste side i dokumentasjonen.',
        'Legg ved vedlegga.',
        'Send i posten til ',
      ],
    },
    steg_simple: {
      [CaseType.KLAGE]: ['Skriv ut klaga.', 'Skriv under klaga.', 'Legg ved vedlegga.', 'Send i posten til '],
      [CaseType.ANKE]: ['Skriv ut anka.', 'Skriv under anka.', 'Legg ved vedlegga.', 'Send i posten til '],
      [CaseType.ETTERSENDELSE_KLAGE]: [
        'Skriv ut dokumentasjonen.',
        'Skriv under dokumentasjonen.',
        'Legg ved vedlegga.',
        'Send i posten til ',
      ],
      [CaseType.ETTERSENDELSE_ANKE]: [
        'Skriv ut dokumentasjonen.',
        'Skriv under dokumentasjonen.',
        'Legg ved vedlegga.',
        'Send i posten til ',
      ],
    },
  },
  post: {
    should_log_in_digital_heading: {
      [CaseType.KLAGE]: 'Logg inn for å sende klaga og vedlegg digitalt',
      [CaseType.ANKE]: 'Logg inn for å sende anka og vedlegg digitalt',
      [CaseType.ETTERSENDELSE_KLAGE]: 'Logg inn for å ettersende dokumentasjon digitalt',
      [CaseType.ETTERSENDELSE_ANKE]: 'Logg inn for å ettersende dokumentasjon digitalt',
    },
    should_log_in_digital: {
      [CaseType.KLAGE]:
        'Du kan halde fram utan å logge inn, men då må du skrive ut klaga, signere ho og sende ho i posten.',
      [CaseType.ANKE]:
        'Du kan halde fram utan å logge inn, men då må du skrive ut anka, signere ho og sende ho i posten.',
      [CaseType.ETTERSENDELSE_KLAGE]:
        'Du kan halde fram utan å logge inn, men då må du skrive ut dokumentasjonen, signere den og sende den i posten.',
      [CaseType.ETTERSENDELSE_ANKE]:
        'Du kan halde fram utan å logge inn, men då må du skrive ut dokumentasjonen, signere den og sende den i posten.',
    },
    employer_info_registered_power_of_attorney: {
      [CaseType.KLAGE]:
        'Har du registrert fullmakt i Navs fullmaktsløysing, kan du logge inn og sende inn klaga på vegner av ein annan person.',
      [CaseType.ANKE]:
        'Har du registrert fullmakt i Navs fullmaktsløysing, kan du logge inn og sende inn anka på vegner av ein annan person.',
      [CaseType.ETTERSENDELSE_KLAGE]:
        'Har du registrert fullmakt i Navs fullmaktsløysing, kan du logge inn og ettersende dokumentasjon til klaga på vegner av ein annan person.',
      [CaseType.ETTERSENDELSE_ANKE]:
        'Har du registrert fullmakt i Navs fullmaktsløysing, kan du logge inn og ettersende dokumentasjon til anka på vegner av ein annan person.',
    },
    employer_info_unregistered_power_of_attorney: {
      [CaseType.KLAGE]:
        'Er du fullmektig utan registrert fullmakt i Navs fullmaktsløysing, advokat eller arbeidsgivar som klagar, må du sende klaga i posten. Oppgi fødselsnummer eller D-nummer til personen vedtaket gjeld, skriv ut klaga og signer ho.',
      [CaseType.ANKE]:
        'Er du fullmektig utan registrert fullmakt i Navs fullmaktsløysing, advokat eller arbeidsgivar som ankar, må du sende anka i posten. Oppgi fødselsnummer eller D-nummer til personen vedtaket gjeld, skriv ut anka og signer ho.',
      [CaseType.ETTERSENDELSE_KLAGE]:
        'Er du fullmektig utan registrert fullmakt i Navs fullmaktsløysing, advokat eller arbeidsgivar som ettersender dokumentasjon til klaga, må du sende dokumentasjonen i posten. Oppgi fødselsnummer eller D-nummer til personen vedtaket gjeld, skriv ut dokumentasjonen og signer den.',
      [CaseType.ETTERSENDELSE_ANKE]:
        'Er du fullmektig utan registrert fullmakt i Navs fullmaktsløysing, advokat eller arbeidsgivar som ettersender dokumentasjon til anka, må du sende dokumentasjonen i posten. Oppgi fødselsnummer eller D-nummer til personen vedtaket gjeld, skriv ut dokumentasjonen og signer den.',
    },
  },
  user_loader: {
    loading_user: 'Lastar...',
    error: 'Feil ved henting av brukar.',
  },
  case_loader: {
    loading: 'Lastar...',
    format_error: (id: string, error: Error) => `Klarte ikkje hente sak med ID "${id}". ${error.message}`,
  },
  not_found_page: {
    title: 'Finn ikkje sida',
    description: 'Sida du vart send til, finst ikkje.',
    go_to_nav_klage: 'Gå til Klage og anke',
  },
  case_file_error_page: {
    attachment: {
      not_found: {
        title: 'Fann ikkje vedlegget',
        description: 'Vedlegget finst ikkje. Det kan ha blitt sletta.',
      },
      gone: {
        title: 'Vedlegget er ikkje lenger tilgjengeleg',
        description:
          'Saka er send inn, og vedlegga er difor sletta herifrå. Vedlegga vart sende inn saman med saka. Du finn saka di på Mi side.',
      },
      forbidden: {
        title: 'Du har ikkje tilgang til vedlegget',
        description: 'Du har ikkje ei gyldig fullmakt for personen saka gjeld.',
      },
      unavailable: {
        title: 'Vedlegget kan ikkje visast',
        description: 'Lenkja kan vere feil. Gå tilbake til saka og opne vedlegget derifrå.',
      },
      error: {
        title: 'Noko gjekk gale',
        description: 'Vi kunne ikkje hente vedlegget akkurat no. Prøv igjen om litt.',
      },
    },
    pdf: {
      not_found: {
        title: 'Fann ikkje PDF-en',
        description: 'PDF-en finst ikkje.',
      },
      gone: {
        title: 'PDF-en er ikkje lenger tilgjengeleg',
        description: 'Saka er send inn, og PDF-en er difor ikkje lenger tilgjengeleg her. Du finn saka di på Mi side.',
      },
      forbidden: {
        title: 'Du har ikkje tilgang til PDF-en',
        description: 'Du har ikkje ei gyldig fullmakt for personen saka gjeld.',
      },
      unavailable: {
        title: 'PDF-en kan ikkje visast',
        description: 'Gå tilbake til saka og prøv igjen.',
      },
      error: {
        title: 'Noko gjekk gale',
        description: 'Vi kunne ikkje hente PDF-en akkurat no. Prøv igjen om litt.',
      },
    },
    innsending_pdf: {
      not_found: {
        title: 'Fann ikkje PDF-en',
        description: 'PDF-en finst ikkje.',
      },
      gone: {
        title: 'Saka er allereie send inn',
        description: 'Saka er send inn digitalt, så du treng ikkje sende henne i posten. Du finn saka di på Mi side.',
      },
      forbidden: {
        title: 'Du har ikkje tilgang til PDF-en',
        description: 'Du har ikkje ei gyldig fullmakt for personen saka gjeld.',
      },
      unavailable: {
        title: 'PDF-en kan ikkje visast',
        description:
          'Gå tilbake til saka og sjekk at alt er fylt ut, og at vedlegga er lasta opp. Prøv deretter på nytt.',
      },
      error: {
        title: 'Noko gjekk gale',
        description: 'Vi kunne ikkje hente PDF-en akkurat no. Prøv igjen om litt.',
      },
    },
    try_again: 'Prøv igjen',
    go_to_min_side: 'Gå til Mi side',
  },
  error_messages: {
    [ErrorMessageKeys.MAX_UPLOAD_SIZE]: `Filstorleiken kan ikkje vere større enn ${MAX_SIZE_UPLOAD_MIB_SINGLE} MB.`,
    [ErrorMessageKeys.TOO_LARGE]: `Filstorleiken kan ikkje vere større enn ${MAX_SIZE_UPLOAD_MIB_SINGLE} MB.`,
    [ErrorMessageKeys.TOTAL_TOO_LARGE]: `Total filstorleik kan ikkje vere større enn ${MAX_SIZE_UPLOAD_MIB_TOTAL} MB.`,
    [ErrorMessageKeys.ENCRYPTED]: 'Fila kan vere passordverna. Fjern passordvernet og last opp på nytt.',
    [ErrorMessageKeys.EMPTY]: 'Du kan ikkje sende inn ei tom fil.',
    [ErrorMessageKeys.VIRUS]: 'Vi mistenker at fila di inneheld eit virus, den kan derfor ikkje sendast inn.',
    [ErrorMessageKeys.FILE_COULD_NOT_BE_CONVERTED]:
      'Du har prøvd å leggje til eit vedlegg med eit format vi ikkje støttar. Vedlegg er avgrensa til PNG, JPEG og PDF.',
    [ErrorMessageKeys.FILENAME_TOO_LONG]: `Fila har eit namn som er for langt. Prøv å gje fila eit namn på maksimum ${MAX_FILENAME_LENGTH} teikn og last opp igjen.`,
    download: 'Klarte ikkje å laste ned PDF. Ver venleg og prøv på nytt seinare.',
    could_not_add: 'Kunne ikkje leggje til',
    attachment_missing: (tittel: string) => `Vedlegget «${tittel}» manglar. Last det opp på nytt.`,
    uploaded_files: 'Opplasta filer',
    skjema: {
      title: 'Feil i skjema',
      fnr_dnr_or_npid: 'Du må fylle inn eit gyldig fødselsnummer, D-nummer eller NPID.',
      vedtak_date:
        'Du må enten la feltet stå tomt, eller fylle inn ein dato som er ein gyldig dato, og som ikkje er i framtida.',
      vedtak_date_required: 'Du må fylle inn ein gyldig dato som ikkje er i framtida.',
      fornavn: 'Du må fylle inn fornamn og mellomnamn.',
      etternavn: 'Du må fylle inn etternamn.',
      begrunnelse: 'Du må skrive ei grunngiving før du går vidare.',
      case_is_at_ka: 'Du må velje om du har motteke brev.',
      vedleggEllerFritekstLoggedIn: 'Du må laste opp minst eitt vedlegg eller skrive ei grunngiving før du går vidare.',
      vedleggEllerFritekstLoggedOut:
        'Du må enten velje at du skal sende med vedlegg eller skrive ei grunngiving før du går vidare.',
    },
    date: {
      invalid_format: 'Du må velje ein gyldig dato.',
      invalid_range: (from: Date, to: Date) =>
        `Du må velje ein dato som er mellom ${format(from, PRETTY_FORMAT)} og ${format(to, PRETTY_FORMAT)}`,
    },
    create_error: {
      [CaseType.KLAGE]: 'Klarte ikkje å opprette klage',
      [CaseType.ANKE]: 'Klarte ikkje å opprette anke',
      [CaseType.ETTERSENDELSE_KLAGE]: 'Klarte ikkje å opprette ettersending',
      [CaseType.ETTERSENDELSE_ANKE]: 'Klarte ikkje å opprette ettersending',
    },
  },
  common: {
    next_button: 'Gå vidare',
    loading: 'Lastar...',
    logged_out: 'Du har blitt logga ut. For å halde fram må du logge inn igjen.',
    log_in: 'Logg inn',
    generic_error: 'Noko gjekk gale. Ver venleg og prøv igjen seinare.',
    fnr_dnr_or_npid: 'Fødselsnummer, D-nummer eller NPID',
    fornavn: 'Fornamn og mellomnamn',
    etternavn: 'Etternamn',
    download: 'Last ned / skriv ut',
    back: 'Tilbake',
    last_changed: 'Sist endra',
    delete: 'Slett',
    cancel: 'Avbryt',
    yes: 'Ja',
    no: 'Nei',
    expires_in: (exp: string) => `Du vil bli logga ut ${exp}. For å halde fram må du berre logge inn igjen.`,
    has_attachments_label: 'Eg skal sende med vedlegg.',
    not_specified: 'Ikkje spesifisert',
    login_copy_reminder:
      'Når du loggar inn, blir forklaring, saksnummer og vedtaksdato sletta. Kopier det du vil ta vare på før du loggar inn.',
  },
  icons: {
    externalLink: 'Åpne lenke i ny fane',
    summary: 'Oppsummering',
    receipt: 'Kvittering',
  },
};

export const CASE_TYPE_NAMES_LOWER_CASE_NN = {
  [CaseType.KLAGE]: 'klage',
  [CaseType.ANKE]: 'anke',
  [CaseType.ETTERSENDELSE_KLAGE]: 'ettersending for klage',
  [CaseType.ETTERSENDELSE_ANKE]: 'ettersending for anke',
};
