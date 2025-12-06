export interface Address {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
}

export interface Shipper {
    name: string;
    address: Address;
    phone: string;
    email: string;
}

export interface Recipient {
    name: string;
    address: Address;
    phone: string;
    email: string;
}

export interface CustomsDeclaration {
    items: Array<{
        description: string;
        quantity: number;
        value: number;
        weight: number;
    }>;
    totalValue: number;
    currency: string;
}