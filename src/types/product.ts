export interface ProductFormValues{
    name: string;
    price: number;
    weight: number; // dalam gram
    stock: number; // jumlah stok
    description?: string;
    image: FileList;
    imageUrl?: string;
}
