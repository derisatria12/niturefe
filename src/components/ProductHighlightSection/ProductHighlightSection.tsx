import { Link, useNavigate } from 'react-router-dom';
import useGrpcApi from '../../hooks/useGrpcApi';
import { useEffect, useState } from 'react';
import { getCartClient, getProductClient } from '../../api/grpc/client';
import { formatToIDR } from '../../utils/number';
import { useAuthStore } from '../../store/auth';
import Swal from 'sweetalert2';

interface Product{
    id: string,
    name: string,
    price: number,
    imageUrl: string,
    stock: number,
}

interface ProductHighlightSectionProps {
    beforeFooter?: boolean;
}

function ProductHighlightSection(props: ProductHighlightSectionProps) {
    const [items, setItems] = useState<Product[]>([]);
    const productApi = useGrpcApi();
    const navigate = useNavigate();
    const isLoggedIn = useAuthStore(state => state.isLoggedIn); 
    const addToCartApi = useGrpcApi();

    useEffect(() => {
        const fetchData = async() => {
            const res = await productApi.callApi(getProductClient().highlightProducts({}));

            setItems(res.response.data.map(d => ({
                id: d.id,
                imageUrl: d.imageUrl,
                name: d.name,
                price: d.price,
                stock: d.stock,
            })))
        }

        fetchData();
    }, []);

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
        <div className={`product-section ${props.beforeFooter ? 'before-footer-section' : ''}`}>
            <div className="container">
                <div className="row">
                    <div className="col-md-12 col-lg-3 mb-5 mb-lg-0">
                        <h2 className="mb-4 section-title">Dibuat dengan material terbaik.</h2>
                        <p className="mb-4">Rasakan perpaduan sempurna antara keahlian dan daya tahan. Furnitur kami dibuat dengan material premium untuk meningkatkan estetika dan kenyamanan ruang Anda.</p>
                        <p><Link to="/shop" className="btn">Jelajahi</Link></p>
                    </div>

                    {/* Scrollable Product Items Container */}
                    <div className="col-md-12 col-lg-9">
                        <div 
                            style={{
                                display: 'flex',
                                overflowX: 'auto',
                                gap: '20px',
                                paddingBottom: '20px',
                                scrollBehavior: 'smooth',
                                WebkitOverflowScrolling: 'touch',
                                msOverflowStyle: '-ms-autohiding-scrollbar',
                            }}
                            className="product-carousel"
                        >
                            {items.map(item => (
                                <div 
                                    key={item.id} 
                                    style={{
                                        minWidth: '280px',
                                        flex: '0 0 auto',
                                    }}
                                >
                                    <div className="product-item">
                                        <Link to={`/products/${item.id}`}>
                                            <img src={item.imageUrl} className="img-fluid product-thumbnail" alt="product_image" />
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
                                            <img src="/images/cross.svg" className="img-fluid" alt="Cross" />
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Scroll Indicator */}
                        {items.length > 3 && (
                            <div style={{ textAlign: 'center', marginTop: '10px', color: '#888', fontSize: '14px' }}>
                                ← Geser untuk melihat produk lainnya →
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Custom CSS for scrollbar styling */}
            <style>{`
                .product-carousel::-webkit-scrollbar {
                    height: 8px;
                }
                .product-carousel::-webkit-scrollbar-track {
                    background: #f1f1f1;
                    border-radius: 10px;
                }
                .product-carousel::-webkit-scrollbar-thumb {
                    background: #888;
                    border-radius: 10px;
                }
                .product-carousel::-webkit-scrollbar-thumb:hover {
                    background: #555;
                }
                @media (max-width: 768px) {
                    .product-carousel {
                        gap: 15px !important;
                    }
                    .product-carousel > div {
                        min-width: 240px !important;
                    }
                }
            `}</style>
        </div>
    )
}

export default ProductHighlightSection;
