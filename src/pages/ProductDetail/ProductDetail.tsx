import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductClient, getCartClient } from '../../api/grpc/client';
import useGrpcApi from '../../hooks/useGrpcApi';
import { formatToIDR } from '../../utils/number';
import { formatWeight } from '../../utils/cart';
import Swal from 'sweetalert2';
import PlainHeroSection from '../../components/PlainHeroSection/PlainHeroSection';
import ReviewList from '../../components/ReviewList/ReviewList';
import ReviewForm from '../../components/ReviewForm/ReviewForm';
import reviewApi from '../../api/reviewApi';
import { useAuthStore } from '../../store/auth';
import { ReviewItem, GetReviewStatsResponse } from '../../pb/review/review';

interface ProductDetail {
    id: string;
    name: string;
    price: number;
    weight: number;
    description: string;
    imageUrl: string;
    stock: number;
}

function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isLoggedIn } = useAuthStore();
    const token = localStorage.getItem('access_token') || '';
    const detailApi = useGrpcApi();
    const addToCartApi = useGrpcApi();
    const [product, setProduct] = useState<ProductDetail | null>(null);
    const [quantity, setQuantity] = useState<number>(1);
    
    // Review states
    const [reviews, setReviews] = useState<ReviewItem[]>([]);
    const [reviewStats, setReviewStats] = useState<GetReviewStatsResponse | null>(null);
    const [loadingReviews, setLoadingReviews] = useState(false);
    const [showReviewForm, setShowReviewForm] = useState(false);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const res = await detailApi.callApi(getProductClient().detailProduct({
                    id: id ?? ""
                }));

                setProduct({
                    id: res.response.id,
                    name: res.response.name,
                    price: res.response.price,
                    weight: res.response.weight,
                    description: res.response.description,
                    imageUrl: res.response.imageUrl,
                    stock: res.response.stock,
                });
            } catch (error) {
                Swal.fire({
                    title: "Produk Tidak Ditemukan",
                    icon: "error"
                });
                navigate("/shop");
            }
        };

        fetchDetail();
    }, [id]);

    // Load reviews
    useEffect(() => {
        const loadReviews = async () => {
            if (!id) return;
            
            setLoadingReviews(true);
            try {
                const [reviewsData, statsData] = await Promise.all([
                    reviewApi.listReviewsByProduct(id, 1, 10),
                    reviewApi.getReviewStats(id)
                ]);

                setReviews(reviewsData.reviews || []);
                setReviewStats(statsData);
            } catch (error) {
                console.error('Failed to load reviews:', error);
            } finally {
                setLoadingReviews(false);
            }
        };

        loadReviews();
    }, [id]);

    const handleAddToCart = async () => {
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
                // User clicked Login
                navigate('/login', { state: { from: `/product/${id}` } });
            } else if (result.dismiss === Swal.DismissReason.cancel) {
                // User clicked Daftar (Register)
                navigate('/register', { state: { from: `/product/${id}` } });
            }
            // If close button or outside click, do nothing
            return;
        }

        // User is logged in, proceed with adding to cart
        try {
            await addToCartApi.callApi(getCartClient().addProductToCart({
                productId: product?.id ?? "",
                quantity: quantity,
            }));

            Swal.fire({
                title: "Berhasil",
                text: "Produk ditambahkan ke keranjang",
                icon: "success"
            });
        } catch (error: any) {
            Swal.fire({
                title: "Gagal",
                text: error.message || "Gagal menambahkan ke keranjang",
                icon: "error"
            });
        }
    };

    const handleSubmitReview = async (rating: number, comment: string) => {
        if (!token || !id) return;

        try {
            await reviewApi.createReview(id, rating, comment, token);
            
            // Reload reviews
            const [reviewsData, statsData] = await Promise.all([
                reviewApi.listReviewsByProduct(id, 1, 10),
                reviewApi.getReviewStats(id)
            ]);

            setReviews(reviewsData.reviews || []);
            setReviewStats(statsData);
            setShowReviewForm(false);
        } catch (error: any) {
            throw new Error(error.message || 'Gagal mengirim review');
        }
    };

    if (detailApi.isLoading || !product) {
        return (
            <>
                <PlainHeroSection title="Detail Produk" />
                <div className="untree_co-section">
                    <div className="container">
                        <div className="text-center">
                            <div className="spinner-border" role="status">
                                <span className="sr-only">Loading...</span>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <PlainHeroSection title={product.name} />
            <div className="untree_co-section">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 mb-5 mb-md-0">
                            <img src={product.imageUrl} alt={product.name} className="img-fluid rounded" />
                        </div>
                        <div className="col-md-6">
                            <h2 className="mb-3">{product.name}</h2>
                            <p className="text-primary h4 mb-4">{formatToIDR(product.price)}</p>
                            
                            {/* Review Stats */}
                            {reviewStats && reviewStats.totalReviews > 0 && (
                                <div className="mb-3 d-flex align-items-center">
                                    <div className="d-flex align-items-center">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <span key={star} style={{ color: star <= Math.round(reviewStats.averageRating) ? '#ffc107' : '#e4e5e9', fontSize: '1.2rem' }}>
                                                ★
                                            </span>
                                        ))}
                                    </div>
                                    <span className="ms-2 text-muted">
                                        {reviewStats.averageRating.toFixed(1)} ({reviewStats.totalReviews} review)
                                    </span>
                                </div>
                            )}
                            
                            <div className="mb-3">
                                <strong>Berat:</strong> {formatWeight(product.weight)}
                            </div>

                            {/* Stock Info */}
                            <div className="mb-3">
                                <strong>Stok:</strong> 
                                {product.stock > 0 ? (
                                    <span className="ml-2" style={{ 
                                        color: product.stock <= 5 ? '#ffc107' : '#28a745',
                                        fontWeight: 'bold'
                                    }}>
                                        {product.stock} unit tersedia
                                    </span>
                                ) : (
                                    <span className="ml-2" style={{ color: '#dc3545', fontWeight: 'bold' }}>
                                        Stok Habis
                                    </span>
                                )}
                            </div>

                            <div className="mb-4">
                                <strong>Deskripsi:</strong>
                                <p className="mt-2">{product.description || "Tidak ada deskripsi"}</p>
                            </div>

                            <div className="row mb-4">
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label htmlFor="quantity" className="font-weight-bold">Jumlah</label>
                                        <div className="input-group mb-3" style={{ maxWidth: '120px' }}>
                                            <div className="input-group-prepend">
                                                <button 
                                                    className="btn btn-outline-black"
                                                    type="button"
                                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                    disabled={product.stock === 0}
                                                >
                                                    -
                                                </button>
                                            </div>
                                            <input 
                                                type="text" 
                                                className="form-control text-center"
                                                value={quantity}
                                                onChange={(e) => {
                                                    const val = parseInt(e.target.value) || 1;
                                                    setQuantity(Math.min(Math.max(1, val), product.stock));
                                                }}
                                                disabled={product.stock === 0}
                                            />
                                            <div className="input-group-append">
                                                <button 
                                                    className="btn btn-outline-black"
                                                    type="button"
                                                    onClick={() => setQuantity(Math.min(quantity + 1, product.stock))}
                                                    disabled={product.stock === 0 || quantity >= product.stock}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                        {product.stock > 0 && quantity >= product.stock && (
                                            <small className="text-warning">Maksimal {product.stock} unit</small>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="mb-3">
                                <button 
                                    className="btn btn-black btn-lg py-3 btn-block"
                                    onClick={handleAddToCart}
                                    disabled={addToCartApi.isLoading || product.stock === 0}
                                >
                                    {product.stock === 0 ? "Stok Habis" : (addToCartApi.isLoading ? "Menambahkan..." : "Tambah ke Keranjang")}
                                </button>
                            </div>

                            <div>
                                <button 
                                    className="btn btn-outline-black btn-lg py-3 btn-block"
                                    onClick={() => navigate("/shop")}
                                >
                                    Kembali ke Toko
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Reviews Section */}
                    <div className="row mt-5">
                        <div className="col-12">
                            <h3 className="mb-4">Review Produk</h3>
                            
                            {isLoggedIn && !showReviewForm && (
                                <div className="mb-4">
                                    <button 
                                        className="btn btn-primary"
                                        onClick={() => setShowReviewForm(true)}
                                    >
                                        Tulis Review
                                    </button>
                                </div>
                            )}

                            {showReviewForm && isLoggedIn && (
                                <div className="mb-4">
                                    <ReviewForm
                                        productId={id || ''}
                                        onSubmit={handleSubmitReview}
                                        onSubmitSuccess={() => {}}
                                    />
                                    <button 
                                        className="btn btn-outline-secondary mt-2"
                                        onClick={() => setShowReviewForm(false)}
                                    >
                                        Batal
                                    </button>
                                </div>
                            )}

                            <ReviewList reviews={reviews} loading={loadingReviews} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ProductDetail;
