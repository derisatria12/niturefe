import { useForm } from "react-hook-form";
import FormInput from "../FormInput/FormInput";
import * as yup from 'yup';
import { yupResolver } from "@hookform/resolvers/yup";
import CurrencyInput from "../CurrencyInput/CurrencyInput";
import { type ProductFormValues } from "../../types/product";
import { useEffect } from "react";

const createProductsSchema = yup.object().shape({
    name: yup.string().required("Nama Produk wajib diisi"),
    price: yup.number().required("Harga Produk wajib diisi").typeError("Harga Produk tidak valid").moreThan(0, "Harga Produk harus lebih dari 0"),
    weight: yup.number().required("Berat Produk wajib diisi").typeError("Berat Produk tidak valid").moreThan(0, "Berat Produk harus lebih dari 0"),
    stock: yup.number().required("Stok Produk wajib diisi").typeError("Stok Produk tidak valid").min(0, "Stok tidak boleh negatif").integer("Stok harus bilangan bulat"),
    description: yup.string(),
    image: yup.mixed<FileList>().required("Gambar Produk wajib diisi")
        .test("fileLength", "Gambar Produk wajib diisi", (filelist) => {
            return filelist.length > 0
        })
        .test("fileType", "Format Gambar tidak valid", (fileList) => {
            return fileList && fileList.length > 0 ? ["image/jpeg", "image/png"].includes(fileList[0].type) : true
        })
})

const editProductsSchema = yup.object().shape({
    name: yup.string().required("Nama Produk wajib diisi"),
    price: yup.number().required("Harga Produk wajib diisi").typeError("Harga Produk tidak valid").moreThan(0, "Harga Produk harus lebih dari 0"),
    weight: yup.number().required("Berat Produk wajib diisi").typeError("Berat Produk tidak valid").moreThan(0, "Berat Produk harus lebih dari 0"),
    stock: yup.number().required("Stok Produk wajib diisi").typeError("Stok Produk tidak valid").min(0, "Stok tidak boleh negatif").integer("Stok harus bilangan bulat"),
    description: yup.string(),
    image: yup.mixed<FileList>()
        .test("fileType", "Format Gambar tidak valid", (fileList) => {
            return fileList && fileList.length > 0 ? ["image/jpeg", "image/png"].includes(fileList[0].type) : true
        })
})

interface ProductFormProps{
    onSubmit: (values: ProductFormValues) => void;
    disabled? : boolean;
    defaultValues?: ProductFormValues;
    isEdit?: boolean;
}

function ProductForm(props : ProductFormProps) {
    const form = useForm<ProductFormValues>({
        resolver : yupResolver(props.isEdit ? editProductsSchema : createProductsSchema),
        defaultValues: props.defaultValues,
    });

    const submitHandler = (values: ProductFormValues) => {
        console.log('ProductForm submit', values);
        props.onSubmit(values)
    }

    useEffect(() => {
        if (props.defaultValues){
            form.reset(props.defaultValues);

        }
    }, [props.defaultValues]);

    return (
        <div className="p-4 p-lg-5 border bg-white">
            <form onSubmit={form.handleSubmit(submitHandler)}>
                <FormInput<ProductFormValues>
                    errors = {form.formState.errors}
                    name = "name"
                    register = {form.register}
                    type = "text"
                    label = "Nama Produk"
                    placeholder = "Nama Produk"
                    labelRequired  
                    disabled = {props.disabled}
                />

                <CurrencyInput<ProductFormValues>
                    errors = {form.formState.errors}
                    name = "price"
                    control={form.control}
                    label = "Harga"
                    placeholder = "Harga Produk"
                    labelRequired
                    disabled = {props.disabled}
                />

                <FormInput<ProductFormValues>
                    errors = {form.formState.errors}
                    name = "weight"
                    register = {form.register}
                    type = "number"
                    label = "Berat (gram)"
                    placeholder = "Berat produk dalam gram, contoh: 5000 untuk 5kg"
                    labelRequired
                    disabled = {props.disabled}
                />

                <FormInput<ProductFormValues>
                    errors = {form.formState.errors}
                    name = "stock"
                    register = {form.register}
                    type = "number"
                    label = "Stok"
                    placeholder = "Jumlah stok tersedia, contoh: 50"
                    labelRequired
                    disabled = {props.disabled}
                />

                <FormInput<ProductFormValues>
                    errors = {form.formState.errors}
                    name = "description"
                    register = {form.register}
                    type = "textarea"
                    label = "Deskripsi"
                    placeholder = "Deskripsi Produk . . ."
                    disabled = {props.disabled}
                />

                {props.defaultValues?.imageUrl && 
                    <img className="w-50" src={props.defaultValues?.imageUrl} alt="product_image"/>
                }
                <FormInput<ProductFormValues>
                    errors = {form.formState.errors}
                    name = "image"
                    register = {form.register}
                    type = "image"
                    label = "Gambar Produk"
                    placeholder = "Gambar Produk"
                    labelRequired  
                    disabled = {props.disabled}
                />

                <div className="form-group">
                    <button className="btn btn-primary" type="submit" disabled={props.disabled} >Simpan Produk</button>
                </div>
            </form>
            
        </div>
    )
}

export default ProductForm;
