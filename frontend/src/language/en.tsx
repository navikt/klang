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

export const en: Translations = {
  skjema: {
    steps: {
      [CaseType.KLAGE]: ['Reason', 'Summary', 'Sending'],
      [CaseType.ANKE]: ['Reason', 'Summary', 'Sending'],
      [CaseType.ETTERSENDELSE_KLAGE]: ['Documentation', 'Summary', 'Sending'],
      [CaseType.ETTERSENDELSE_ANKE]: ['Documentation', 'Summary', 'Sending'],
    },
    employer_info: {
      [CaseType.KLAGE]:
        "If you are a representative without power of attorney registered in Nav's power of attorney service, a lawyer or an employer submitting a complaint, you must send the complaint by post. Enter the national identity number or D-number of the person the decision applies to, print the complaint and sign it as a representative or employer.",
      [CaseType.ANKE]:
        "If you are a representative without power of attorney registered in Nav's power of attorney service, a lawyer or an employer submitting an appeal, you must send the appeal by post. Enter the national identity number or D-number of the person the decision applies to, print the appeal and sign it as a representative or employer.",
      [CaseType.ETTERSENDELSE_KLAGE]:
        "If you are a representative without power of attorney registered in Nav's power of attorney service, a lawyer or an employer submitting additional documentation for the complaint, you must send the documentation by post. Enter the national identity number or D-number of the person the decision applies to, print the documentation and sign it as a representative or employer.",
      [CaseType.ETTERSENDELSE_ANKE]:
        "If you are a representative without power of attorney registered in Nav's power of attorney service, a lawyer or an employer submitting additional documentation for the appeal, you must send the documentation by post. Enter the national identity number or D-number of the person the decision applies to, print the documentation and sign it as a representative or employer.",
    },
    common: {
      title_fragment: {
        [CaseType.KLAGE]: 'complain',
        [CaseType.ANKE]: 'appeal',
        [CaseType.ETTERSENDELSE_KLAGE]: 'additional documentation',
        [CaseType.ETTERSENDELSE_ANKE]: 'additional documentation',
      },
      page_title: {
        [CaseType.KLAGE]: 'Complain against decision',
        [CaseType.ANKE]: 'Appeal against decision',
        [CaseType.ETTERSENDELSE_KLAGE]: 'Submit additional documentation',
        [CaseType.ETTERSENDELSE_ANKE]: 'Submit additional documentation',
      },
    },
    begrunnelse: {
      begrunnelse_og_vedlegg: 'Reason and attachments',
      loggedOutModal: {
        loggedOut: 'You have been logged out',
        login: 'Do you want to log in again?',
        yes: 'Yes',
        logout: 'Log out',
      },
      case_done_modal: {
        title: {
          [CaseType.KLAGE]: 'The complaint has already been submitted',
          [CaseType.ANKE]: 'The appeal has already been submitted',
          [CaseType.ETTERSENDELSE_KLAGE]: 'The additional documentation has already been submitted',
          [CaseType.ETTERSENDELSE_ANKE]: 'The additional documentation has already been submitted',
        },
        message: {
          [CaseType.KLAGE]: (
            <span>
              Your complaint has already been submitted. You can view the receipt <Link href="./kvittering">here</Link>.
            </span>
          ),
          [CaseType.ANKE]: (
            <span>
              Your appeal has already been submitted. You can view the receipt <Link href="./kvittering">here</Link>.
            </span>
          ),
          [CaseType.ETTERSENDELSE_KLAGE]: (
            <span>
              Your additional documentation has already been submitted. You can view the receipt{' '}
              <Link href="./kvittering">here</Link>.
            </span>
          ),
          [CaseType.ETTERSENDELSE_ANKE]: (
            <span>
              Your additional documentation has already been submitted. You can view the receipt{' '}
              <Link href="./kvittering">here</Link>.
            </span>
          ),
        },
      },
      autosave: {
        tooltip: 'We are saving your changes automatically.',
        saved: 'Last saved',
        failed: 'Failed to save',
      },
      attachments: {
        clear_errors: 'Remove error messsages',
        title: 'Attachments',
        upload_button_text: 'Upload new attachment',
        description: 'If you have information you wish to attach, upload it here.',
        supported_types: [
          <span key="1">Supported file types: </span>,
          <span key="2">
            <b>PNG</b>
          </span>,
          <span key="3">, </span>,
          <span key="4">
            <b>JPEG</b>
          </span>,
          <span key="5"> and </span>,
          <span key="6">
            <b>PDF</b>
          </span>,
          <span key="7">.</span>,
        ],
        size_limit: `The file size cannot exceed ${MAX_SIZE_UPLOAD_MIB_SINGLE} MB, and the total size of all attachments cannot exceed ${MAX_SIZE_UPLOAD_MIB_TOTAL} MB.`,
      },
      saksnummer: {
        title: 'Case number (optional)',
        internalTitle: 'Case number',
        change: 'Change',
      },
      reasons: {
        title: { [CaseType.KLAGE]: 'What do you disagree with? (optional)' },
        texts: {
          [Reason.AVSLAG_PAA_SOKNAD]: 'My application has been rejected',
          [Reason.FOR_LITE_UTBETALT]: 'The payment I received was too little',
          [Reason.UENIG_I_NOE_ANNET]: 'I disagree with something else in my decision',
          [Reason.UENIG_I_VEDTAK_OM_TILBAKEBETALING]: 'I disagree with the decision concerning repayment',
        },
      },
      vedtak_date: {
        title: {
          [CaseType.KLAGE]: 'Date of decision (optional)',
          [CaseType.ANKE]: 'Date of the complaint decision from Klageinstans',
          [CaseType.ETTERSENDELSE_KLAGE]: 'Date of decision (optional)',
          [CaseType.ETTERSENDELSE_ANKE]: 'Date of the complaint decision from Klageinstans',
        },
        anke_after_2027_warning:
          'Appeals against decisions dated January 1st 2027 or later must be sent directly to Trygderetten.',
        ettersendelse_anke_after_2027_warning: (
          <>
            If you want to submit additional documentation in an appeal concerning a decision from Klageinstans dated
            January 1st 2027 or later, you must submit the documentation directly to Trygderetten. You can find
            information about how to submit documentation at <a href="https://trygderetten.no/">Trygderetten</a>.
          </>
        ),
        send_to_trygderetten: 'Send appeal to Trygderetten',
      },
      klageenhet: {
        radio_title:
          'Have you received a letter from Klageinstans or another unit in Nav stating that your case has been sent to Klageinstans?',
      },
      begrunnelse_text: {
        title: {
          [CaseType.KLAGE]: 'Why do you disagree?',
          [CaseType.ANKE]: 'Why do you disagree with the complaint decision?',
          [CaseType.ETTERSENDELSE_KLAGE]: 'What do you want to add? (optional)',
          [CaseType.ETTERSENDELSE_ANKE]: 'What do you want to add? (optional)',
        },
        description: {
          [CaseType.KLAGE]:
            'Explain in your own words what you disagree with and what you wish to have changed. Attach documents that can show Nav why you disagree.',
          [CaseType.ANKE]:
            'Explain in your own words what you disagree with in the complaint decision and what you wish to have changed. Attach any documents you want to follow your case to the Social Security Court (Trygderetten).',
          [CaseType.ETTERSENDELSE_KLAGE]: 'If you have anything to add, you may write it here.',
          [CaseType.ETTERSENDELSE_ANKE]: 'If you have anything to add, you may write it here.',
        },
        placeholder: {
          [CaseType.KLAGE]: 'Write your reason here',
          [CaseType.ANKE]: 'Write your reason here',
          [CaseType.ETTERSENDELSE_KLAGE]: 'Write here',
          [CaseType.ETTERSENDELSE_ANKE]: 'Write here',
        },
      },
      next_button: 'Continue',
      delete_title: {
        [CaseType.KLAGE]: 'Delete complaint and return to start page',
        [CaseType.ANKE]: 'Delete appeal and return to start page',
        [CaseType.ETTERSENDELSE_KLAGE]: 'Delete additional documentation and return to start page',
        [CaseType.ETTERSENDELSE_ANKE]: 'Delete additional documentation and return to start page',
      },
      errors: {
        finished: {
          [CaseType.KLAGE]: 'The complaint has already been submitted',
          [CaseType.ANKE]: 'The appeal has already been submitted',
          [CaseType.ETTERSENDELSE_KLAGE]: 'The additional documentation has already been submitted',
          [CaseType.ETTERSENDELSE_ANKE]: 'The additional documentation has already been submitted',
        },
      },
      fullmakt: {
        saken_gjelder: 'The case concerns',
        fullmakt: 'Power of attorney',
        fetch_user_error: 'Error fetching user',
        set_saken_gjelder_error: 'Unknown error when selecting who the case concerns',
        me: 'Myself',
      },
    },
    summary: {
      title: {
        logged_in: 'Review before you submit',
        not_logged_in: 'Review',
      },
      error_title: 'You must go back and fix these errors before you can submit',
      submit_error: {
        [CaseType.KLAGE]: 'Failed to submit complaint. Unknown error.',
        [CaseType.ANKE]: 'Failed to submit appeal. Unknown error.',
        [CaseType.ETTERSENDELSE_KLAGE]: 'Failed to submit additional documentation. Unknown error.',
        [CaseType.ETTERSENDELSE_ANKE]: 'Failed to submit additional documentation. Unknown error.',
      },
      sections: {
        person: {
          title: <>Personal data</>,
          info_from:
            'Obtained from the National Registry (Folkeregisteret) and the Common Contact Register (Kontakt- og reserverasjonsregisteret).',
        },
        case: {
          title: 'Information from the case',
          vedtak: {
            [CaseType.KLAGE]: 'Date of decision',
            [CaseType.ANKE]: 'Date of the complaint decision from Klageinstans',
            [CaseType.ETTERSENDELSE_KLAGE]: 'Date of decision',
            [CaseType.ETTERSENDELSE_ANKE]: 'Date of the complaint decision from Klageinstans',
          },
          saksnummer: 'Case number',
          from_system: 'Obtained from internal system',
        },
        begrunnelse: {
          title: {
            [CaseType.KLAGE]: 'Reason in your complaint',
            [CaseType.ANKE]: 'Reason in your appeal',
            [CaseType.ETTERSENDELSE_KLAGE]: 'Reason in your additional documentation',
            [CaseType.ETTERSENDELSE_ANKE]: 'Reason in your additional documentation',
          },
          what: {
            [CaseType.KLAGE]: 'What is your complaint about?',
            [CaseType.ANKE]: 'What is your appeal about?',
            [CaseType.ETTERSENDELSE_KLAGE]: 'What is your additional documentation about?',
            [CaseType.ETTERSENDELSE_ANKE]: 'What is your additional documentation about?',
          },
          why: {
            [CaseType.KLAGE]: 'Why do you disagree?',
            [CaseType.ANKE]: 'Why do you disagree with the complaint decision?',
            [CaseType.ETTERSENDELSE_KLAGE]: 'What do you want to add?',
            [CaseType.ETTERSENDELSE_ANKE]: 'What do you want to add?',
          },
          documents: 'Attached documents',
        },
        login: {
          notice: {
            [CaseType.KLAGE]:
              "You can still log in if you are submitting a complaint on your own behalf or on behalf of someone you represent through a power of attorney registered in Nav's power of attorney service. You can then submit the complaint online.",
            [CaseType.ANKE]:
              "You can still log in if you are submitting an appeal on your own behalf or on behalf of someone you represent through a power of attorney registered in Nav's power of attorney service. You can then submit the appeal online.",
            [CaseType.ETTERSENDELSE_KLAGE]:
              "You can still log in if you are submitting additional documentation on your own behalf or on behalf of someone you represent through a power of attorney registered in Nav's power of attorney service. You can then submit the documentation online.",
            [CaseType.ETTERSENDELSE_ANKE]:
              "You can still log in if you are submitting additional documentation on your own behalf or on behalf of someone you represent through a power of attorney registered in Nav's power of attorney service. You can then submit the documentation online.",
          },
          employer_notice: {
            [CaseType.KLAGE]:
              'If you are a representative without registered power of attorney, a lawyer or an employer submitting a complaint, you must print the complaint, sign it and send it by post.',
            [CaseType.ANKE]:
              'If you are a representative without registered power of attorney, a lawyer or an employer submitting an appeal, you must print the appeal, sign it and send it by post.',
            [CaseType.ETTERSENDELSE_KLAGE]:
              'If you are a representative without registered power of attorney, a lawyer or an employer submitting additional documentation for the complaint, you must print the documentation, sign it and send it by post.',
            [CaseType.ETTERSENDELSE_ANKE]:
              'If you are a representative without registered power of attorney, a lawyer or an employer submitting additional documentation for the appeal, you must print the documentation, sign it and send it by post.',
          },
          action: 'Log in',
        },
        confirm: {
          legend: 'Confirmation - send by post yourself',
          label: {
            [CaseType.KLAGE]: 'I understand that I have to print and send the complaint by post myself.',
            [CaseType.ANKE]: 'I understand that I have to print and send the appeal by post myself.',
            [CaseType.ETTERSENDELSE_KLAGE]:
              'I understand that I have to print and send the additional documentation by post myself.',
            [CaseType.ETTERSENDELSE_ANKE]:
              'I understand that I have to print and send the additional documentation by post myself.',
          },
          error: {
            [CaseType.KLAGE]: 'You must confirm that you want to print and send the complaint by post yourself.',
            [CaseType.ANKE]: 'You must confirm that you want to print and send the appeal by post yourself.',
            [CaseType.ETTERSENDELSE_KLAGE]:
              'You must confirm that you want to print and send the additional documentation by post yourself.',
            [CaseType.ETTERSENDELSE_ANKE]:
              'You must confirm that you want to print and send the additional documentation by post yourself.',
          },
        },
      },
      next: (status: CaseStatus, type: CaseType) =>
        status === CaseStatus.DRAFT ? 'Submit' : `See submitted ${CASE_TYPE_NAMES_LOWER_CASE_EN[type]}`,
      post_link: 'Download if you would rather send by post',
      documents: 'Attached documents',
      kvitteringInfo: {
        [CaseType.KLAGE]:
          'You will be sent to a confirmation page when the complaint has been submitted. If you do not see a confirmation page at the end, the complaint has not been submitted and you must submit it again.',
        [CaseType.ANKE]:
          'You will be sent to a confirmation page when the appeal has been submitted. If you do not see a confirmation page at the end, the appeal has not been submitted and you must submit it again.',
        [CaseType.ETTERSENDELSE_KLAGE]:
          'You will be sent to a confirmation page when the additional documentation has been submitted. If you do not see a confirmation page at the end, the submission has not been completed and you must submit it again.',
        [CaseType.ETTERSENDELSE_ANKE]:
          'You will be sent to a confirmation page when the additional documentation has been submitted. If you do not see a confirmation page at the end, the submission has not been completed and you must submit it again.',
      },
    },
    kvittering: {
      title: {
        [CaseType.KLAGE]: 'Confirmation for submitted complaint',
        [CaseType.ANKE]: 'Confirmation for submitted appeal',
        [CaseType.ETTERSENDELSE_KLAGE]: 'Confirmation for additional documentation',
        [CaseType.ETTERSENDELSE_ANKE]: 'Confirmation for additional documentation',
      },
      download: {
        [CaseType.KLAGE]: 'See and download your complaint',
        [CaseType.ANKE]: 'See and download your appeal',
        [CaseType.ETTERSENDELSE_KLAGE]: 'See and download your additional documentation',
        [CaseType.ETTERSENDELSE_ANKE]: 'See and download your additional documentation',
      },
      sent: 'Submitted',
      general_info: {
        title: 'The rest is now our responsibility',
        description: (type: CaseType, ytelse: Innsendingsytelse) => [
          `You don't have to do anything else. We will contact you if we have any questions or if we need further information from you. If you have forgotten to include any documentation, you can still `,
          <Link key="internal" to={`/en/${getEttersendelsePath(type)}/${ytelse.toLowerCase()}`} as={ReactRouterLink}>
            forward documentation
          </Link>,
          '. If you remember that you have forgotten anything later, you can forward documentation via ',
          <ExternalLink key="external" href="https://www.nav.no/klage" inline openInSameWindow>
            nav.no/klage
          </ExternalLink>,
          ' by clicking on "Forward documentation" for what the case is about.',
        ],
      },
      read_more: [
        <span key="1">You can read more about the further processing of your complaint on our </span>,
        <span key="2">
          <ExternalLink key="topic" href="https://www.nav.no/klagerettigheter/en" inline>
            topic pages about complaints and appeals
          </ExternalLink>
        </span>,
        <span key="3">.</span>,
      ],
      loading: {
        title: {
          [CaseType.KLAGE]: 'Submitting complaint ...',
          [CaseType.ANKE]: 'Submitting appeal ...',
          [CaseType.ETTERSENDELSE_KLAGE]: 'Submitting additional documentation ...',
          [CaseType.ETTERSENDELSE_ANKE]: 'Submitting additional documentation ...',
        },
        still_working: 'Still working ...',
      },
      see_estimate: [
        <span key="1">You can see </span>,
        <span key="2">
          <ExternalLink key="processing" href="https://www.nav.no/saksbehandlingstider" inline>
            the expected case processing time for complaints and appeals
          </ExternalLink>
        </span>,
        <span key="3"> in a separate overview.</span>,
      ],
    },
  },
  innsending: {
    title: 'What do you do now?',
    steg: {
      [CaseType.KLAGE]: [
        'Print the complaint. The print includes a pre-made front page. This should be placed on top. Follow the instructions on the front page.',
        'Sign the front page and the last page of the complaint.',
        'Add the attachments.',
        'Send by post to ',
      ],
      [CaseType.ANKE]: [
        'Print the appeal. The print includes a pre-made front page. This should be placed on top. Follow the instructions on the front page.',
        'Sign the appeal.',
        'Add the attachments.',
        'Send by post to ',
      ],
      [CaseType.ETTERSENDELSE_KLAGE]: [
        'Print the documentation. The print includes a pre-made front page. This should be placed on top. Follow the instructions on the front page.',
        'Sign the front page and the last page of the documentation.',
        'Add the attachments.',
        'Send by post to ',
      ],
      [CaseType.ETTERSENDELSE_ANKE]: [
        'Print the documentation. The print includes a pre-made front page. This should be placed on top. Follow the instructions on the front page.',
        'Sign the front page and the last page of the documentation.',
        'Add the attachments.',
        'Send by post to ',
      ],
    },
    steg_simple: {
      [CaseType.KLAGE]: ['Print the complaint.', 'Sign the complaint.', 'Add the attachments.', 'Send by post to '],
      [CaseType.ANKE]: ['Print the appeal.', 'Sign the appeal.', 'Add the attachments.', 'Send by post to '],
      [CaseType.ETTERSENDELSE_KLAGE]: [
        'Print the documentation.',
        'Sign the documentation.',
        'Add the attachments.',
        'Send by post to ',
      ],
      [CaseType.ETTERSENDELSE_ANKE]: [
        'Print the documentation.',
        'Sign the documentation.',
        'Add the attachments.',
        'Send by post to ',
      ],
    },
  },
  post: {
    should_log_in_digital_heading: {
      [CaseType.KLAGE]: 'Log in to submit the complaint and attachments online',
      [CaseType.ANKE]: 'Log in to submit the appeal and attachments online',
      [CaseType.ETTERSENDELSE_KLAGE]: 'Log in to submit additional documentation online',
      [CaseType.ETTERSENDELSE_ANKE]: 'Log in to submit additional documentation online',
    },
    should_log_in_digital: {
      [CaseType.KLAGE]:
        'You can continue without logging in, but you must then print the complaint, sign it and send it by post.',
      [CaseType.ANKE]:
        'You can continue without logging in, but you must then print the appeal, sign it and send it by post.',
      [CaseType.ETTERSENDELSE_KLAGE]:
        'You can continue without logging in, but you must then print the documentation, sign it and send it by post.',
      [CaseType.ETTERSENDELSE_ANKE]:
        'You can continue without logging in, but you must then print the documentation, sign it and send it by post.',
    },
    employer_info_registered_power_of_attorney: {
      [CaseType.KLAGE]:
        "If you have power of attorney registered in Nav's power of attorney service, you can log in and submit the complaint on behalf of another person.",
      [CaseType.ANKE]:
        "If you have power of attorney registered in Nav's power of attorney service, you can log in and submit the appeal on behalf of another person.",
      [CaseType.ETTERSENDELSE_KLAGE]:
        "If you have power of attorney registered in Nav's power of attorney service, you can log in and submit additional documentation for the complaint on behalf of another person.",
      [CaseType.ETTERSENDELSE_ANKE]:
        "If you have power of attorney registered in Nav's power of attorney service, you can log in and submit additional documentation for the appeal on behalf of another person.",
    },
    employer_info_unregistered_power_of_attorney: {
      [CaseType.KLAGE]:
        "If you are a representative without power of attorney registered in Nav's power of attorney service, a lawyer or an employer submitting a complaint, you must send the complaint by post. Enter the national identity number or D-number of the person the decision applies to, print the complaint and sign it.",
      [CaseType.ANKE]:
        "If you are a representative without power of attorney registered in Nav's power of attorney service, a lawyer or an employer submitting an appeal, you must send the appeal by post. Enter the national identity number or D-number of the person the decision applies to, print the appeal and sign it.",
      [CaseType.ETTERSENDELSE_KLAGE]:
        "If you are a representative without power of attorney registered in Nav's power of attorney service, a lawyer or an employer submitting additional documentation for the complaint, you must send the documentation by post. Enter the national identity number or D-number of the person the decision applies to, print the documentation and sign it.",
      [CaseType.ETTERSENDELSE_ANKE]:
        "If you are a representative without power of attorney registered in Nav's power of attorney service, a lawyer or an employer submitting additional documentation for the appeal, you must send the documentation by post. Enter the national identity number or D-number of the person the decision applies to, print the documentation and sign it.",
    },
  },
  user_loader: {
    loading_user: 'Loading...',
    error: 'Error loading user.',
  },
  case_loader: {
    loading: 'Loading...',
    format_error: (id: string, error: Error) => `Failed to retrieve case with ID "${id}". ${error.message}`,
  },
  not_found_page: {
    title: 'Page not found',
    description: 'The page you were sent to does not exist.',
    go_to_nav_klage: 'Go to Complaint and appeal',
  },
  case_file_error_page: {
    attachment: {
      not_found: {
        title: 'Attachment not found',
        description: 'The attachment does not exist. It may have been deleted.',
      },
      gone: {
        title: 'The attachment is no longer available',
        description:
          'The case has been submitted, so the attachments have been deleted from here. The attachments were submitted together with the case. You can find your case on My page.',
      },
      forbidden: {
        title: 'You do not have access to the attachment',
        description: 'You do not have a valid power of attorney for the person the case concerns.',
      },
      unavailable: {
        title: 'The attachment cannot be displayed',
        description: 'The link may be incorrect. Go back to your case and open the attachment from there.',
      },
      error: {
        title: 'Something went wrong',
        description: 'We could not retrieve the attachment right now. Please try again shortly.',
      },
    },
    pdf: {
      not_found: {
        title: 'PDF not found',
        description: 'The PDF does not exist.',
      },
      gone: {
        title: 'The PDF is no longer available',
        description:
          'The case has been submitted, so the PDF is no longer available here. You can find your case on My page.',
      },
      forbidden: {
        title: 'You do not have access to the PDF',
        description: 'You do not have a valid power of attorney for the person the case concerns.',
      },
      unavailable: {
        title: 'The PDF cannot be displayed',
        description: 'Go back to your case and try again.',
      },
      error: {
        title: 'Something went wrong',
        description: 'We could not retrieve the PDF right now. Please try again shortly.',
      },
    },
    innsending_pdf: {
      not_found: {
        title: 'PDF not found',
        description: 'The PDF does not exist.',
      },
      gone: {
        title: 'Your case has already been submitted',
        description:
          'Your case was submitted digitally, so you do not need to send it by post. You can find your case on My page.',
      },
      forbidden: {
        title: 'You do not have access to the PDF',
        description: 'You do not have a valid power of attorney for the person the case concerns.',
      },
      unavailable: {
        title: 'The PDF cannot be displayed',
        description:
          'Go back to your case and check that everything is filled in and that your attachments are uploaded. Then try again.',
      },
      error: {
        title: 'Something went wrong',
        description: 'We could not retrieve the PDF right now. Please try again shortly.',
      },
    },
    try_again: 'Try again',
    go_to_min_side: 'Go to My page',
  },
  error_messages: {
    [ErrorMessageKeys.MAX_UPLOAD_SIZE]: `The file size cannot be larger than ${MAX_SIZE_UPLOAD_MIB_SINGLE} MB.`,
    [ErrorMessageKeys.TOO_LARGE]: `The file size cannot be larger than ${MAX_SIZE_UPLOAD_MIB_SINGLE} MB.`,
    [ErrorMessageKeys.TOTAL_TOO_LARGE]: `Total file size cannot exceed ${MAX_SIZE_UPLOAD_MIB_TOTAL} MB.`,
    [ErrorMessageKeys.ENCRYPTED]:
      'The file may be password protected. Remove the password protection and upload it again.',
    [ErrorMessageKeys.EMPTY]: 'You cannot include an empty file.',
    [ErrorMessageKeys.VIRUS]: 'We suspect that your file contains a virus, therefore is cannot be included.',
    [ErrorMessageKeys.FILE_COULD_NOT_BE_CONVERTED]:
      'You have tried to include an attachment with a format we do not support. Attachments are limited to til PNG, JPEG, and PDF.',
    [ErrorMessageKeys.FILENAME_TOO_LONG]: `The file has a name that is too long. Try giving the file a name with a maximum of ${MAX_FILENAME_LENGTH} characters and upload again.`,
    download: 'Failed to download PDF. Please try again later.',
    could_not_add: 'Could not add',
    attachment_missing: (tittel: string) => `The attachment "${tittel}" is missing. Upload it again.`,
    uploaded_files: 'Uploaded files',
    skjema: {
      title: 'Form is not complete',
      fnr_dnr_or_npid: 'You must input a valid national identity number, D number or NPID.',
      vedtak_date: 'You must either leave the field empty, or input a valid date that is not in the future.',
      vedtak_date_required: 'You must input a valid date that is not in the future.',
      fornavn: 'You must input a first and middle name.',
      etternavn: 'You must input a surname.',
      begrunnelse: 'You must state a reason before continuing.',
      case_is_at_ka: 'You must select whether you have received a letter.',
      vedleggEllerFritekstLoggedIn:
        'You must either upload at least one attachment or write a reason before continuing.',
      vedleggEllerFritekstLoggedOut:
        'You must either choose to include attachments or write a reason before continuing.',
    },
    date: {
      invalid_format: 'You must input a valid date.',
      invalid_range: (from: Date, to: Date) =>
        `You must input a date that is between ${format(from, PRETTY_FORMAT)} and ${format(to, PRETTY_FORMAT)}.`,
    },
    create_error: {
      [CaseType.KLAGE]: 'Failed to create complaint.',
      [CaseType.ANKE]: 'Failed to create appeal.',
      [CaseType.ETTERSENDELSE_KLAGE]: 'Failed to create additional documentation.',
      [CaseType.ETTERSENDELSE_ANKE]: 'Failed to create additional documentation.',
    },
  },
  common: {
    next_button: 'Continue',
    loading: 'Loading...',
    logged_out: 'You have been logged out. To continue, you just need to log in again.',
    log_in: 'Log in',
    generic_error: 'Something went wrong. Please try again later.',
    fnr_dnr_or_npid: 'National identity number, D number or NPID',
    fornavn: 'First and middle name',
    etternavn: 'Surname',
    download: 'Download / print',
    back: 'Back',
    last_changed: 'Last changed',
    delete: 'Delete',
    cancel: 'Cancel',
    yes: 'Yes',
    no: 'No',
    expires_in: (exp: string) => `You will be logged out ${exp}. To continue, you just need to log in again.`,
    has_attachments_label: 'I will include attachments.',
    not_specified: 'Not specified.',
    login_copy_reminder:
      'When you log in, your explanation, case number and decision date will be deleted. Copy any information you want to keep before logging in.',
  },
  icons: {
    externalLink: 'Open link in new tab',
    summary: 'Summary',
    receipt: 'Receipt',
  },
};

export const CASE_TYPE_NAMES_LOWER_CASE_EN = {
  [CaseType.KLAGE]: 'complaint',
  [CaseType.ANKE]: 'appeal',
  [CaseType.ETTERSENDELSE_KLAGE]: 'additional documentation for complaint',
  [CaseType.ETTERSENDELSE_ANKE]: 'additional documentation for appeal',
};
