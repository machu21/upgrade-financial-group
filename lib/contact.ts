export interface ContactPhone {
  display: string;
  value: string;
  label: string;
  telHref: string;
  smsHref: string;
}

export const CONTACT_PHONES: ContactPhone[] = [
  {
    display: "(714) 854-3451",
    value: "7148543451",
    label: "Main Office / Line 1",
    telHref: "tel:7148543451",
    smsHref: "sms:7148543451",
  },
  {
    display: "(714) 930-3996",
    value: "7149303996",
    label: "Benjamin Angeles (Founder)",
    telHref: "tel:7149303996",
    smsHref: "sms:7149303996",
  },
  {
    display: "(714) 930-3962",
    value: "7149303962",
    label: "Maristel Angeles (CEO)",
    telHref: "tel:7149303962",
    smsHref: "sms:7149303962",
  },
];

export const PRIMARY_PHONE = CONTACT_PHONES[0];
export const CONTACT_EMAIL = "ceo@upgradefinancialgroup.com";
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;
export const SMS_CALL_NOTICE =
  "All phone numbers are capable of both voice calls and SMS text messages.";
