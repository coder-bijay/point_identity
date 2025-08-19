export interface ContactInfoRequestBody {
  contactType: string;
  companyName: string;
  firstName: string;
  lastName: string;
  country: string;
  phone: string;
  email: string;
  comment: string;
  threats?: string[];
}
