export interface RawCertificate {
  title: string;
  urlDirect?: string;
  published: string;
  srcImage: string;
  srcImageSecondary?: string;
  secondaryLabel?: string;
  thisAcademic: boolean;
  best?: boolean;
  tags?: string[];
  description?: string;
}

export const rawCertificates: RawCertificate[] = [];
