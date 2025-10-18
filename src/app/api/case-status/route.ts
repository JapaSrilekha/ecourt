import { NextResponse } from 'next/server';
import { searchCaseByCnr, searchCaseByDetails } from '@/app/actions';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Basic validation
    if (!body.cnr && !(body.caseType && body.caseNumber && body.caseYear)) {
      return NextResponse.json(
        { error: 'Provide either a CNR or full case details.' },
        { status: 400 }
      );
    }
    
    let result;
    if (body.cnr) {
      result = await searchCaseByCnr(body.cnr);
    } else {
      result = await searchCaseByDetails({
        caseType: body.caseType,
        caseNumber: body.caseNumber,
        caseYear: body.caseYear,
      });
    }

    return NextResponse.json(result);

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'An internal server error occurred.' },
      { status: 500 }
    );
  }
}
