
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
