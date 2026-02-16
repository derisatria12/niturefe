import { useEffect, useState } from "react";
import Pagination from "../Pagination/Pagination"
import useGrpcApi from "../../hooks/useGrpcApi";
import { getCartClient, getProductClient } from "../../api/grpc/client";
import { formatToIDR } from "../../utils/number";
import Swal from "sweetalert2";
import { useAuthStore } from "../../store/auth";
import { useNavigate } from "react-router";
import { Link } from "react-router-dom";

interface Product{
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    stock: number;
}

function ProductListSection() {
    const isLoggedIn = useAuthStore(state => state.isLoggedIn); 
    const addToCartApi = useGrpcApi();
    const listApi = useGrpcApi();
    const [currentPage, setCurrentPage] = useState(1);
    const [items, setItems] = useState<Product[]>([]);
    const [totalPages, setTotalPages] = useState<number>(0);
    const navigate = useNavigate();

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    useEffect(() => {
        const fetchData = async() => {
            const res = await listApi.callApi(getProductClient().listProduct({
                pagination: {
                    currentPage: currentPage,
                    itemPerPage: 8,
                }
            }));

            setItems(res.response.data.map(d => ({
                id: d.id,
                imageUrl: d.imageUrl,
                name: d.name,
                price: d.price,
                stock: d.stock,
            })))
            setTotalPages(res.response.pagination?.totalPageCount ?? 0);
        }

        fetchData();
    }, [currentPage]);

    const addToCartHandler = async (productId: string) => {
        // Check if user is logged in
        if (!isLoggedIn) {
            const result = await Swal.fire({
                title: "Login Diperlukan",
                html: "Silakan login atau daftar terlebih dahulu untuk menambahkan produk ke keranjang",
                icon: "info",
                showCancelButton: true,
                confirmButtonText: "Login",
                cancelButtonText: "Daftar",
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#28a745",
                showCloseButton: true
            });

            if (result.isConfirmed) {
                navigate('/login');
            } else if (result.dismiss === Swal.DismissReason.cancel) {
                navigate('/register');
            }
            return;
        }

        if (addToCartApi.isLoading) {
            return;
        }

        await addToCartApi.callApi(getCartClient().addProductToCart({
            productId,
        }));

        Swal.fire({
            icon: 'success',
            title: 'Berhasil ditambahkan ke keranjang',
        });
    }

    return (
        <div className="untree_co-section product-section before-footer-section">
            <div className="container">
                <div className="row">

                    {items.map(item => (
                        <div key={item.id} className="col-12 col-md-4 col-lg-3 mb-5">
                            <div className="product-item">
                                <Link to={`/products/${item.id}`}>
                                    <img src={item.imageUrl} className="img-fluid product-thumbnail" />
                                </Link>
                                <Link to={`/products/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                    <h3 className="product-title">{item.name}</h3>
                                </Link>
                                <strong className="product-price">{formatToIDR(item.price)}</strong>
                                
                                {/* Stock Badge */}
                                <div className="mt-2 mb-2">
                                    {item.stock > 0 ? (
                                        <span className="badge" style={{ 
                                            backgroundColor: item.stock <= 5 ? '#ffc107' : '#28a745',
                                            color: 'white',
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            fontSize: '12px'
                                        }}>
                                            Stok: {item.stock}
                                        </span>
                                    ) : (
                                        <span className="badge" style={{ 
                                            backgroundColor: '#dc3545',
                                            color: 'white',
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            fontSize: '12px'
                                        }}>
                                            Stok Habis
                                        </span>
                                    )}
                                </div>

                                <span 
                                    className="icon-cross" 
                                    onClick={() => item.stock > 0 && addToCartHandler(item.id)}
                                    style={{ 
                                        opacity: item.stock > 0 ? 1 : 0.3,
                                        cursor: item.stock > 0 ? 'pointer' : 'not-allowed'
                                    }}
                                >
                                    <img src="images/cross.svg" className="img-fluid" />
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            </div>
        </div>
    )
}

export default ProductListSection
