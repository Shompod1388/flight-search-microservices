export interface Booking {
    id: string;
    flightId: string;
    userId: string;
    bookingDate: Date;
    status: 'confirmed' | 'pending' | 'canceled';
}

export interface PaymentDetails {
    paymentId: string;
    bookingId: string;
    amount: number;
    paymentDate: Date;
    paymentMethod: 'credit_card' | 'paypal' | 'bank_transfer';
}