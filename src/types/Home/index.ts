export interface IHomeFaqItem {
  question: string;
  answer: string;
  link?: {
    href: string;
    label: string;
  };
}
