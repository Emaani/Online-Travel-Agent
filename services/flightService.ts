import { FlightOption } from '../types';

// Maps common city names to all their relevant airport codes
export const CITY_ALIASES: Record<string, string[]> = {
  'NAIROBI': ['NBO', 'WIL'], // International & Wilson (Safari)
  'ARUSHA': ['ARK', 'JRO'],  // Domestic & Kilimanjaro Intl
  'KILIMANJARO': ['JRO'],
  'MOMBASA': ['MBA', 'UKA'], // Moi Intl & Ukunda (Diani)
  'ZANZIBAR': ['ZNZ'],
  'DAR ES SALAAM': ['DAR'],
  'KIGALI': ['KGL'],
  'ENTEBBE': ['EBB'],
  'KAMPALA': ['EBB'],
  'MASAI MARA': ['MRE'],
  'SERENGETI': ['SEU'],
  'BWINDI': ['KHX']
};

// Fallback for direct code lookup
export const AIRPORT_CODES: Record<string, string> = {
  'EBB': 'EBB', 'KHX': 'KHX', 'KSE': 'KSE', 'PAF': 'PAF',
  'NBO': 'NBO', 'WIL': 'WIL', 'MBA': 'MBA', 'MRE': 'MRE', 'UKA': 'UKA', 'MYD': 'MYD',
  'JRO': 'JRO', 'ARK': 'ARK', 'ZNZ': 'ZNZ', 'DAR': 'DAR', 'SEU': 'SEU', 'LKY': 'LKY',
  'KGL': 'KGL', 'KME': 'KME'
};

const MOCK_SCHEDULES = [
    // --- INTERNATIONAL REGIONAL (JETS) ---

    // Entebbe (EBB) <-> Nairobi (NBO)
    { route: 'EBB-NBO', airline: 'Uganda Airlines', flight: 'UR 202', time: '06:00', duration: '1h 15m', price: '$280' },
    { route: 'EBB-NBO', airline: 'Kenya Airways', flight: 'KQ 411', time: '09:00', duration: '1h 15m', price: '$350' },
    { route: 'EBB-NBO', airline: 'Uganda Airlines', flight: 'UR 204', time: '16:00', duration: '1h 15m', price: '$280' },
    
    { route: 'NBO-EBB', airline: 'Kenya Airways', flight: 'KQ 410', time: '07:30', duration: '1h 15m', price: '$350' },
    { route: 'NBO-EBB', airline: 'Uganda Airlines', flight: 'UR 203', time: '13:00', duration: '1h 15m', price: '$280' },
    { route: 'NBO-EBB', airline: 'Kenya Airways', flight: 'KQ 412', time: '16:50', duration: '1h 15m', price: '$350' },

    // Entebbe (EBB) <-> Kilimanjaro (JRO)
    { route: 'EBB-JRO', airline: 'Uganda Airlines', flight: 'UR 320', time: '15:30', duration: '1h 30m', price: '$310' }, 
    { route: 'JRO-EBB', airline: 'Uganda Airlines', flight: 'UR 321', time: '17:30', duration: '1h 30m', price: '$310' },

    // Entebbe (EBB) <-> Kigali (KGL)
    { route: 'EBB-KGL', airline: 'RwandAir', flight: 'WB 464', time: '08:00', duration: '0h 45m', price: '$220' },
    { route: 'KGL-EBB', airline: 'RwandAir', flight: 'WB 465', time: '06:00', duration: '0h 45m', price: '$220' },

    // Nairobi (NBO) <-> Kigali (KGL)
    { route: 'NBO-KGL', airline: 'Kenya Airways', flight: 'KQ 440', time: '08:00', duration: '1h 20m', price: '$320' },
    { route: 'KGL-NBO', airline: 'RwandAir', flight: 'WB 402', time: '09:00', duration: '1h 20m', price: '$300' },

    // Nairobi (NBO) <-> Kilimanjaro (JRO)
    { route: 'NBO-JRO', airline: 'Precision Air', flight: 'PW 722', time: '08:30', duration: '1h 00m', price: '$240' },
    { route: 'JRO-NBO', airline: 'Precision Air', flight: 'PW 721', time: '06:30', duration: '1h 00m', price: '$240' },

    // Nairobi (NBO) <-> Zanzibar (ZNZ)
    { route: 'NBO-ZNZ', airline: 'Kenya Airways', flight: 'KQ 492', time: '13:00', duration: '1h 40m', price: '$380' },
    { route: 'ZNZ-NBO', airline: 'Kenya Airways', flight: 'KQ 491', time: '03:40', duration: '1h 40m', price: '$380' },

    // Dar es Salaam (DAR) <-> Zanzibar (ZNZ)
    { route: 'DAR-ZNZ', airline: 'Precision Air', flight: 'PW 700', time: '08:00', duration: '0h 30m', price: '$80' },
    { route: 'DAR-ZNZ', airline: 'Coastal Aviation', flight: 'CQ 112', time: '09:30', duration: '0h 20m', price: '$95' },
    { route: 'ZNZ-DAR', airline: 'Precision Air', flight: 'PW 701', time: '09:00', duration: '0h 30m', price: '$80' },

    // Kilimanjaro (JRO) <-> Zanzibar (ZNZ)
    { route: 'JRO-ZNZ', airline: 'Precision Air', flight: 'PW 430', time: '11:00', duration: '1h 20m', price: '$180' },
    { route: 'ZNZ-JRO', airline: 'Precision Air', flight: 'PW 431', time: '13:00', duration: '1h 20m', price: '$180' },

    // --- BUSH / SAFARI FLIGHTS (PROPS) ---

    // Wilson (WIL) <-> Masai Mara (MRE)
    { route: 'WIL-MRE', airline: 'Safarilink', flight: 'SL 01', time: '10:00', duration: '0h 45m', price: '$250' },
    { route: 'WIL-MRE', airline: 'AirKenya', flight: 'P2 851', time: '10:30', duration: '0h 45m', price: '$260' },
    { route: 'MRE-WIL', airline: 'Safarilink', flight: 'SL 02', time: '11:15', duration: '0h 45m', price: '$250' },

    // Entebbe (EBB) <-> Kihihi/Bwindi (KHX)
    { route: 'EBB-KHX', airline: 'Aerolink', flight: 'A8 112', time: '07:00', duration: '1h 10m', price: '$280' },
    { route: 'KHX-EBB', airline: 'Aerolink', flight: 'A8 113', time: '08:45', duration: '1h 10m', price: '$280' },

    // Entebbe (EBB) <-> Kasese/Queen Elizabeth (KSE)
    { route: 'EBB-KSE', airline: 'Aerolink', flight: 'A8 114', time: '10:00', duration: '1h 00m', price: '$280' },

    // Arusha (ARK) <-> Serengeti (SEU)
    { route: 'ARK-SEU', airline: 'Coastal Aviation', flight: 'CQ 202', time: '08:00', duration: '1h 00m', price: '$300' },
    { route: 'SEU-ARK', airline: 'Coastal Aviation', flight: 'CQ 203', time: '10:30', duration: '1h 00m', price: '$300' },

    // Zanzibar (ZNZ) <-> Serengeti (SEU)
    { route: 'ZNZ-SEU', airline: 'Coastal Aviation', flight: 'CQ 130', time: '08:00', duration: '1h 50m', price: '$420' },
    { route: 'SEU-ZNZ', airline: 'Coastal Aviation', flight: 'CQ 131', time: '10:30', duration: '1h 50m', price: '$420' },
];

export const searchFlights = (origin: string, destination: string, date?: string): FlightOption[] => {
    const normalize = (s: string) => s.trim().toUpperCase();
    const originNorm = normalize(origin);
    const destNorm = normalize(destination);

    // Resolve Origin Codes
    let originCodes: string[] = [];
    if (CITY_ALIASES[originNorm]) {
        originCodes = CITY_ALIASES[originNorm];
    } else if (AIRPORT_CODES[originNorm]) {
        originCodes = [AIRPORT_CODES[originNorm]];
    } else {
        originCodes = [originNorm]; // Assume raw code if no match
    }

    // Resolve Destination Codes
    let destCodes: string[] = [];
    if (CITY_ALIASES[destNorm]) {
        destCodes = CITY_ALIASES[destNorm];
    } else if (AIRPORT_CODES[destNorm]) {
        destCodes = [AIRPORT_CODES[destNorm]];
    } else {
        destCodes = [destNorm];
    }

    let allMatches: any[] = [];

    // Cartesian product: Check all Origin Code <-> Destination Code combinations
    // This allows "Nairobi" (NBO, WIL) -> "Masai Mara" (MRE) to find the WIL-MRE connection automatically
    originCodes.forEach(from => {
        destCodes.forEach(to => {
             const matches = MOCK_SCHEDULES.filter(s => s.route === `${from}-${to}`);
             // Enrich match with specific codes used
             const enrichedMatches = matches.map(m => ({ ...m, fromCode: from, toCode: to }));
             allMatches = [...allMatches, ...enrichedMatches];
        });
    });

    return allMatches.map(m => ({
        airline: m.airline,
        price: m.price,
        duration: m.duration,
        stops: 'Non-stop',
        departureTime: m.time,
        fromCode: m.fromCode,
        toCode: m.toCode,
        flightNumber: m.flight
    }));
};