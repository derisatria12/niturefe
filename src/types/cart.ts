export interface CartCheckoutState{
    total : number;
    products: {
        id: string;
        name: string;
        price: number;
        weight: number; // dalam gram
        quantity: number;
        total: number;
    }[]
    cartIds: string[];
}
