import Swal from 'sweetalert2';
import { getProductClient } from '../../api/grpc/client';
import PlainHeroSection from '../../components/PlainHeroSection/PlainHeroSection'
import ProductForm from '../../components/ProductForm/ProductForm'
import useGrpcApi from '../../hooks/useGrpcApi';
import { type ProductFormValues } from '../../types/product';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useEffect, useState } from 'react';

interface uploadImageResponse{
    file_name : string;
    message : string;
    successs : boolean;
}

function AdminEditProduct() {
    const { id } = useParams();
    const detailApi = useGrpcApi();
    const [uploadLoading, setUploadLoading] = useState<boolean>(false);
    const navigate = useNavigate();
    const editProductApi = useGrpcApi();
    const [defaultValues, setDefaultValues] = useState<ProductFormValues | undefined> (undefined)

    useEffect(() => {
        const fetchDetail = async () => {
            const res = await detailApi.callApi(getProductClient().detailProduct({
                id: id ?? ""
            }));

            setDefaultValues({
                name: res.response.name,
                price: res.response.price,
                weight: res.response.weight,
                stock: res.response.stock,
                description: res.response.description,
                image: new DataTransfer().files, 
                imageUrl: res.response.imageUrl,  
            });
        }

        fetchDetail();
    }, [])

    const submitHandler = async (values: ProductFormValues) => {
        console.log('AdminEditProduct submit', values);
        try {
            setUploadLoading(true);
            let newImageFileName = "";
            if (values.image.length > 0){
                const formData = new FormData();
                formData.append("image", values.image[0]);
        
                const uploadResponse = await axios.post<uploadImageResponse>(`${import.meta.env.VITE_REST_API_URL || 'http://localhost:3000'}/product/upload`, formData);

                if (uploadResponse.status !== 200){
                    Swal.fire({
                        title : "Upload Gambar Gagal",
                        text : "Silahkan coba beberapa saat lagi",
                        icon : "error",
                    })
                    return
                }

                newImageFileName = uploadResponse.data.file_name;
            }

        await editProductApi.callApi(getProductClient().editProduct({
            id: id ?? "",
            description: values.description ?? "",
            imageFileName: newImageFileName || (values.imageUrl?.split("/").pop() ?? ""),
            name: values.name,
            price: values.price,
            weight: values.weight,
            stock: values.stock,
        }));

        Swal.fire({
            title : "Edit Produk Sukses",
            icon : "success"
        });

        navigate("/admin/products");
        } finally {
            setUploadLoading(false);
        }
        
    }
    return (
        <>
            <PlainHeroSection title='Edit Produk' />

            <div className="untree_co-section">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-8">
                            <ProductForm 
                                onSubmit={submitHandler} 
                                disabled={editProductApi.isLoading || uploadLoading || detailApi.isLoading}
                                defaultValues={defaultValues} 
                                isEdit
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AdminEditProduct;
