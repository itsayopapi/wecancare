import { Enquiry } from "../components/Enquiry";

interface EnquiryPageProps {
  brochure: boolean;
}

export function EnquiryPage({ brochure }: EnquiryPageProps) {
  return <Enquiry brochure={brochure} />;
}
