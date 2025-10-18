'use server';

import * as z from 'zod';
import type { CaseSearchResult, CauseListItem } from '@/lib/types';

const detailsSchema = z.object({
  caseType: z.string(),
  caseNumber: z.string(),
  caseYear: z.string(),
});

// Simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function searchCaseByCnr(cnr: string): Promise<CaseSearchResult> {
  await delay(1500);

  // Mock different responses based on CNR
  if (cnr.endsWith('2023')) {
    return {
      isListed: true,
      message: 'Case is listed for tomorrow.',
      pdfAvailable: true,
      caseDetails: {
        cnr: cnr,
        caseType: 'Criminal Appeal',
        caseNumber: '123',
        caseYear: '2023',
      },
      listingDetails: {
        courtName: 'Court No. 5, High Court',
        serialNumber: '17',
        listingDate: 'Tomorrow',
      },
    };
  }

  if (cnr.endsWith('2024')) {
    return {
      isListed: false,
      message: 'This case is not listed for hearing today or tomorrow.',
      pdfAvailable: false,
    };
  }

  return {
    isListed: true,
    message: 'Case is listed for today.',
    pdfAvailable: false,
    caseDetails: {
      cnr: cnr,
      caseType: 'Civil Suit',
      caseNumber: '987',
      caseYear: '2022',
    },
    listingDetails: {
      courtName: 'District Court - 3',
      serialNumber: '42',
      listingDate: 'Today',
    },
  };
}

export async function searchCaseByDetails(
  details: z.infer<typeof detailsSchema>
): Promise<CaseSearchResult> {
  await delay(1500);

  if (details.caseNumber === '1234' && details.caseYear === '2023') {
    return {
      isListed: true,
      message: 'Case is listed for today.',
      pdfAvailable: true,
      caseDetails: {
        cnr: 'MHNB010012342023',
        ...details,
      },
      listingDetails: {
        courtName: 'Court No. 1, Supreme Court',
        serialNumber: '5',
        listingDate: 'Today',
      },
    };
  }

  return {
    isListed: false,
    message: 'This case is not listed for hearing today or tomorrow.',
    pdfAvailable: false,
    caseDetails: {
      cnr: 'UPGB030056782022',
      ...details,
    },
  };
}


export async function getTodaysCauseList(): Promise<CauseListItem[]> {
  await delay(1000);

  return [
    { courtName: 'Court No. 1', serialNumber: '1', caseNumber: 'WP 101/2024' },
    { courtName: 'Court No. 1', serialNumber: '2', caseNumber: 'CA 203/2023' },
    { courtName: 'Court No. 2', serialNumber: '1', caseNumber: 'CS 55/2022' },
    { courtName: 'Court No. 2', serialNumber: '2', caseNumber: 'CrlA 99/2024' },
    { courtName: 'Court No. 3', serialNumber: '1', caseNumber: 'WP 105/2024' },
  ];
}
