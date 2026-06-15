import { useMemo } from 'react';
import { useForm } from '@strapi/admin/strapi-admin';
import { Button, Flex } from '@strapi/design-system';
import { Mail, Message } from '@strapi/icons';
import { unstable_useContentManagerContext } from '@strapi/content-manager/strapi-admin';
import { useIntl } from 'react-intl';

import { isContactInquiryModel } from './contact-inquiry-utils';
import {
  buildContactInquiryReplyContent,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from './contact-inquiry-reply-links';

type ContactInquiryReplyActionsProps = {
  slug?: string;
};

type InquiryFormValues = {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
};

export function ContactInquiryReplyActions({ slug: slugProp }: ContactInquiryReplyActionsProps) {
  const { formatMessage, locale } = useIntl();
  const { id, slug: slugFromContext } = unstable_useContentManagerContext();
  const slug = slugProp ?? slugFromContext;
  const values = useForm('ContactInquiryReplyActions', (state) => state.values) as InquiryFormValues;
  const initialValues = useForm(
    'ContactInquiryReplyActionsInitial',
    (state) => state.initialValues,
  ) as InquiryFormValues;

  const inquiry = useMemo(() => {
    const name = String(values?.name ?? initialValues?.name ?? '').trim();
    const email = String(values?.email ?? initialValues?.email ?? '').trim();
    const phone = String(values?.phone ?? initialValues?.phone ?? '').trim();
    const subject = String(values?.subject ?? initialValues?.subject ?? '').trim();
    const message = String(values?.message ?? initialValues?.message ?? '').trim();

    const replyContent = buildContactInquiryReplyContent({
      name,
      subject,
      message,
      adminLocale: locale,
    });

    return {
      email,
      phone,
      whatsAppUrl: buildWhatsAppUrl(phone, replyContent.whatsAppText),
      mailtoUrl: buildMailtoUrl({
        email,
        subject: replyContent.emailSubject,
        body: replyContent.emailBody,
      }),
    };
  }, [initialValues, locale, values]);

  if (!isContactInquiryModel(slug) || !id) {
    return null;
  }

  return (
    <Flex direction="column" gap={2} width="100%" alignItems="stretch">
      <Button
        tag="a"
        href={inquiry.whatsAppUrl ?? undefined}
        target="_blank"
        rel="noopener noreferrer"
        variant="secondary"
        width="100%"
        justifyContent="center"
        startIcon={<Message />}
        disabled={!inquiry.whatsAppUrl}
      >
        {formatMessage({
          id: 'ijef.contact-inquiry.send-message',
          defaultMessage: 'Send message',
        })}
      </Button>
      <Button
        tag="a"
        href={inquiry.mailtoUrl ?? undefined}
        variant="secondary"
        width="100%"
        justifyContent="center"
        startIcon={<Mail />}
        disabled={!inquiry.mailtoUrl}
      >
        {formatMessage({
          id: 'ijef.contact-inquiry.send-email',
          defaultMessage: 'Send email',
        })}
      </Button>
    </Flex>
  );
}
