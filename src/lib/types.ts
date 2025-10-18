export type CaseDetails = {
  cnr: string;
  caseType: string;
  caseNumber: string;
  caseYear: string;
};

export type ListingDetails = {
  courtName: string;
  serialNumber: string;
  listingDate: 'Today' | 'Tomorrow';
};

export type CaseSearchResult = {
  isListed: boolean;
  message: string;
  pdfAvailable: boolean;
  caseDetails?: Partial<CaseDetails>;
  listingDetails?: ListingDetails;
};

export type CauseListItem = {
  courtName: string;
  serialNumber: string;
  caseNumber: string;
};
