import { Link, useParams, useNavigate } from 'react-router-dom';
import PlainHeroSection from '../../components/PlainHeroSection/PlainHeroSection';
import { useEffect, useState } from 'react';
import useGrpcApi from '../../hooks/useGrpcApi';
import { getOrderClient } from '../../api/grpc/client';
import { convertTimestampToDateTime } from '../../utils/date';
import { formatToIDR } from '../../utils/number';
import { ORDER_STATUS_UNPAID } from '../../constants/order';

function CheckoutSuccess() {
    const { id } = useParams();
    const navigate = useNavigate();
    const detailApi = useGrpcApi();
    const [number, setNumber] = useState<string>("");
    const [totalPrice, setTotalPrice] = useState<number>(0);
    const [expiredAt, setExpiredAt] = useState<string>("");
    const [invoiceUrl, setInvoiceUrl] = useState<string>("");
    const [statusCode, setStatusCode] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);
    const [polling, setPolling] = useState<boolean>(false);
    const [pollingCount, setPollingCount] = useState<number>(0);

    const fetchOrderDetail = async () => {
        if (!id) return;
        
        try {
            const res = await detailApi.callApi(getOrderClient().detailOrder({
                id: id ?? "",
            }));

            setNumber(res.response.number);
            setTotalPrice(res.response.total);
            setExpiredAt(convertTimestampToDateTime(res.response.expiredAt));
            setInvoiceUrl(res.response.xenditInvoiceUrl);
            setStatusCode(res.response.orderStatusCode);
            
            return res.response.orderStatusCode;
        } catch (error) {
            console.error('Error fetching order details:', error);
            return null;
        }
    };

    useEffect(() => {
        const initLoad = async () => {
            setLoading(true);
            const status = await fetchOrderDetail();
            setLoading(false);
            
            // If status is UNPAID, start polling for payment status
            if (status === ORDER_STATUS_UNPAID) {
                setPolling(true);
            }
        };

        initLoad();
    }, [id]);

    // Polling effect - check payment status every 3 seconds
    useEffect(() => {
        if (!polling || pollingCount >= 20) { // Max 20 attempts (60 seconds)
            return;
        }

        const pollInterval = setInterval(async () => {
            const status = await fetchOrderDetail();
            setPollingCount(prev => prev + 1);
            
            // If payment is completed, stop polling
            if (status !== ORDER_STATUS_UNPAID) {
                setPolling(false);
                clearInterval(pollInterval);
            }
        }, 3000); // Poll every 3 seconds

        return () => clearInterval(pollInterval);
    }, [polling, pollingCount]);

    if (loading) {
        return (
            <>
                <PlainHeroSection title='Pesanan Dikonfirmasi' />
                <div className="untree_co-section">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-md-8">
                                <div className="p-4 p-lg-5 border bg-white text-center">
                                    <div className="spinner-border text-primary" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                    <p className="mt-3 text-muted">Memuat detail pesanan...</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <PlainHeroSection title='Pesanan Dikonfirmasi' />

            <div className="untree_co-section">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-8">
                            <div className="p-4 p-lg-5 border bg-white">
                                <div className="text-center mb-4">
                                    <span className="display-3 thankyou-icon mb-4">
                                        <i className={`bi ${statusCode === ORDER_STATUS_UNPAID ? 'bi-clock-history text-warning' : 'bi-check-circle-fill text-success'}`}></i>
                                    </span>
                                    <h2 className="text-black">
                                        {statusCode === ORDER_STATUS_UNPAID 
                                            ? 'Menunggu Pembayaran' 
                                            : 'Terima kasih atas pesanan Anda!'}
                                    </h2>
                                    {polling && (
                                        <div className="mt-3">
                                            <div className="spinner-border spinner-border-sm text-primary me-2" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                            <small className="text-muted">Mengecek status pembayaran...</small>
                                        </div>
                                    )}
                                </div>

                                <div className="row mb-4">
                                    <div className="col-12">
                                        <div className="border-bottom pb-2">
                                            <div className="d-flex justify-content-between">
                                                <span className="text-black">Nomor Pesanan:</span>
                                                <strong className="text-black">{number}</strong>
                                            </div>
                                        </div>
                                        <div className="border-bottom py-2">
                                            <div className="d-flex justify-content-between">
                                                <span className="text-black">Total yang harus dibayar:</span>
                                                <strong className="text-black">{formatToIDR(totalPrice)}</strong>
                                            </div>
                                        </div>
                                        {statusCode === ORDER_STATUS_UNPAID &&
                                            <div className="py-2 border-bottom">
                                                <div className="d-flex justify-content-between">
                                                    <span className="text-black">Batas waktu pembayaran:</span>
                                                    <strong className="text-black">{expiredAt}</strong>
                                                </div>
                                            </div>
                                        }
                                    </div>
                                </div>

                                <div className="text-center">
                                    {statusCode === ORDER_STATUS_UNPAID ? (
                                        <>
                                            <a
                                                href={invoiceUrl}
                                                rel="noopener noreferrer"
                                                className="btn btn-primary mb-3"
                                            >
                                                Bayar Sekarang
                                            </a>
                                            <p className="text-muted small">Klik tombol di atas untuk melanjutkan pembayaran</p>
                                        </>
                                    ) : (
                                        <div className="alert alert-success" role="alert">
                                            <i className="bi bi-check-circle me-2"></i>
                                            Pembayaran Anda telah berhasil diproses!
                                        </div>
                                    )}
                                    <div className="mt-3">
                                        <Link to="/shop" className="btn btn-secondary me-2">Lanjut Belanja</Link>
                                        <Link to="/profile/orders" className="btn btn-primary">Lihat Riwayat Pesanan</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CheckoutSuccess;
