export interface Marketer {
  name: string;
  account: string;
  email: string;
  phone: string;
  affiliateLink: string;
  links: { code: string; quantity: number }[];
}