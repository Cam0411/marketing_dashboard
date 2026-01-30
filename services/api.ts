import type { Marketer } from '../types';

const API_URL = 'https://script.google.com/macros/s/AKfycbwv3EK4caT2rXtY2iaHFVMlOR-wkFauT79ErEc0aOSa1mBvAn2sLwczqDw5EsgD45QP/exec';

// A list of CORS proxies to try in sequence for improved reliability.
// Note: The stability of public proxies can vary.
const PROXIES = [
    `https://api.allorigins.win/raw?url=${encodeURIComponent(API_URL)}`,
    `https://corsproxy.io/?${encodeURIComponent(API_URL)}`,
    `https://thingproxy.freeboard.io/fetch/${API_URL}`
];

// We will attempt a direct connection first, then fall back to the proxies.
const URLS_TO_TRY = [API_URL, ...PROXIES];


// Helper function to process the raw data from the API.
const processData = (data: any): Marketer[] => {
    // The API returns data inside a 'data' property.
    const rawMarketers = data?.data;

    if (!Array.isArray(rawMarketers)) {
        console.error("Unexpected data format from API:", data);
        throw new Error('Data received from API is not in an array format.');
    }
    
    // Sanitize and map the data to the Marketer interface.
    // Updated keys to match the actual API response (e.g., 'ten' instead of 'Tên').
    const marketers: Marketer[] = rawMarketers
        .filter(item => item['ten']) // Filter out any empty rows from the sheet
        .map(item => ({
            name: item['ten'],
            account: item['tai_khoan'],
            email: item['mail'],
            phone: String(item['so_dien_thoai']),
            affiliateLink: item['link_tiep_thi'],
            // NOTE: Generating mock data for links and quantity to populate the chart.
            // In a real application, this data would come from the API.
            links: Array.from({ length: Math.floor(Math.random() * 4) + 1 }, () => ({
                code: `REF${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
                quantity: Math.floor(Math.random() * (100 - 5 + 1) + 5),
            })),
        }));

    return marketers;
};

export const fetchMarketerData = async (): Promise<Marketer[]> => {
    let lastError: Error | null = null;

    for (const url of URLS_TO_TRY) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            // If fetch and JSON parsing are successful, process and return the data.
            return processData(data);
        } catch (error) {
            console.error(`Attempt with url "${url}" failed:`, error);
            lastError = error instanceof Error ? error : new Error(String(error));
        }
    }

    // If all proxies failed, throw a comprehensive error.
    if (lastError) {
        throw new Error(`All data sources failed. Last error: ${lastError.message}`);
    }
    
    throw new Error('All attempts to fetch data failed.');
};