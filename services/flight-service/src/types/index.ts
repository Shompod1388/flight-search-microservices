export interface Flight {
    id: string;
    airline: string;
    departure: string;
    arrival: string;
    price: number;
    duration: number;
}

export interface SearchCriteria {
    origin: string;
    destination: string;
    departureDate: string;
    returnDate?: string;
    numberOfPassengers: number;
}