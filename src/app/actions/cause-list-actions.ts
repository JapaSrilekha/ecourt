
'use server';

// Simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

const MOCK_DATA = {
    states: [
        { id: '1', name: 'Maharashtra' },
        { id: '2', name: 'Delhi' },
        { id: '3', name: 'Uttar Pradesh' },
    ],
    districts: {
        '1': [ // Maharashtra
            { id: '101', name: 'Mumbai' },
            { id: '102', name: 'Pune' },
        ],
        '2': [ // Delhi
            { id: '201', name: 'New Delhi' },
            { id: '202', name: 'South West Delhi' },
        ],
        '3': [ // Uttar Pradesh
            { id: '301', name: 'Lucknow' },
            { id: '302', name: 'Ghaziabad' },
        ]
    },
    complexes: {
        '101': [ // Mumbai
            { id: '10101', name: 'Mumbai City Civil Court' },
            { id: '10102', name: 'Small Causes Court, Mumbai' },
        ],
        '102': [ // Pune
            { id: '10201', name: 'District and Sessions Court, Pune' }
        ],
        '201': [ // New Delhi
             { id: '20101', name: 'Patiala House Courts' }
        ],
        '202': [ // South West Delhi
             { id: '20201', name: 'Dwarka District Courts' }
        ],
         '301': [ // Lucknow
             { id: '30101', name: 'Lucknow District Court' }
        ],
        '302': [ // Ghaziabad
             { id: '30201', name: 'Ghaziabad District Court' }
        ]
    },
    courts: {
        '10101': [ // Mumbai City Civil Court
            { id: '1010101', name: 'Court Room No. 1' },
            { id: '1010102', name: 'Court Room No. 2' },
        ],
        '10102': [ // Small Causes Court, Mumbai
            { id: '1010201', name: 'Court No. 5' },
        ],
        '10201': [
            { id: '1020101', name: 'Main Court' },
        ],
        '20101': [
             { id: '2010101', name: 'Court 10' },
        ],
        '20201': [
             { id: '2020101', name: 'Fast-track Court 1' },
        ],
        '30101': [
             { id: '3010101', name: 'CBI Court' },
        ],
        '30201': [
             { id: '3020101', name: 'Additional Sessions Judge Court' },
        ]
    }
};

export async function getStates() {
    await delay(300);
    return MOCK_DATA.states;
}

export async function getDistricts(stateId: string) {
    await delay(500);
    return MOCK_DATA.districts[stateId as keyof typeof MOCK_DATA.districts] || [];
}

export async function getCourtComplexes(districtId: string) {
    await delay(500);
    return MOCK_DATA.complexes[districtId as keyof typeof MOCK_DATA.complexes] || [];
}

export async function getCourts(complexId: string) {
    await delay(500);
    return MOCK_DATA.courts[complexId as keyof typeof MOCK_DATA.courts] || [];
}

