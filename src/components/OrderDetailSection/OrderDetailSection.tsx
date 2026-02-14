import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import useGrpcApi from "../../hooks/useGrpcApi";
import { getOrderClient } from "../../api/grpc/client";
import { DetailOrderResponse } from "../../../pb/order/order";
import OrderStatusBadge from "../OrderStatusBadge/OrderStatusBadge";
import { convertTimestampToDate } from "../../utils/date";
import { formatToIDR } from "../../utils/number";
import { ORDER_STATUS_CANCELED, ORDER_STATUS_DONE, ORDER_STATUS_SHIPPED, ORDER_STATUS_UNPAID } from "../../constants/order";
import Swal from "sweetalert2";

function OrderDetailSection() {
    const { id } = useParams();
    const detailApi = useGrpcApi();
    const updateStatusApi = useGrpcApi();
    const [apiResponse, setApiResponse] = useState<DetailOrderResponse | null>(null);
    const [newStatusCode, setNewStatusCode] = useState<string>("");
    const pollRef = useRef<NodeJS.Timeout | null>(null);
    const pollCountRef = useRef<number>(0);
    const items = apiResponse?.items ?? [];
    const totalPrice = apiResponse?.total ?? 0;
    const orderStatusCode = apiResponse?.orderStatusCode ?? "";
    const POLL_LIMIT = 12; // 12 * 5s = 1 menit polling bila status belum paid
    
    const fetchData = async () => {
        const res = await detailApi.callApi(getOrderClient().detailOrder({ id: id ?? ""}));
        setApiResponse(res.response);
    };

    useEffect(() =>{
        fetchData();
    }, []);

    // Polling otomatis ketika status masih UNPAID agar segera ter-update setelah pembayaran
    useEffect(() => {
        if (orderStatusCode === ORDER_STATUS_UNPAID && !pollRef.current) {
            pollRef.current = setInterval(async () => {
                pollCountRef.current += 1;
                await fetchData();
                // Stop polling jika sudah mencapai batas atau status bukan UNPAID
                if (pollCountRef.current >= POLL_LIMIT) {
                    if (pollRef.current) clearInterval(pollRef.current);
                    pollRef.current = null;
                }
            }, 5000);
        }

        // Stop polling kalau status sudah berubah
        if (orderStatusCode !== ORDER_STATUS_UNPAID && pollRef.current) {
            clearInterval(pollRef.current);
            pollRef.current = null;
            pollCountRef.current = 0;
        }

        return () => {
            if (pollRef.current) {
                clearInterval(pollRef.current);
                pollRef.current = null;
                pollCountRef.current = 0;
            }
        };
    }, [orderStatusCode]);

    const updateStatusHandler = async () => {
        console.log(newStatusCode);

        await updateStatusApi.callApi(getOrderClient().updateOrderStatus({
            newStatusCode: newStatusCode,
            orderId: id ?? "",
        }));

        await Swal.fire({
            icon: 'success',
            title: 'Status pesanan berhasil diperbarui',
        });

        fetchData();
    }

    return (
        <div className="p-4 p-lg-5 border bg-white">
            <Link to="/profile/orders" className="d-inline-block mb-4">
                <button className="btn btn-sm btn-primary">
                    Kembali ke Riwayat
                </button>
            </Link>
            <h2 className="section-title mb-4">Pesanan {apiResponse?.number ?? ""}</h2>

            <div className="row">
                <div className="col-md-6 mb-4">
                    <h3 className="h5 mb-3">Informasi Pengiriman</h3>
                    <div className="p-3 border rounded">
                        <p className="mb-2"><strong>Nama:</strong> {apiResponse?.userFullName ?? ""}</p>
                        <p className="mb-2"><strong>Telepon:</strong> {apiResponse?.phoneNumber ?? ""}</p>
                        <p className="mb-2"><strong>Alamat:</strong> {apiResponse?.address ?? ""}</p>
                        <p className="mb-0"><strong>Catatan:</strong> {apiResponse?.notes ?? ""}</p>
                    </div>
                </div>

                <div className="col-md-6 mb-4">
                    <h3 className="h5 mb-3">Status Pesanan</h3>
                    <div className="p-3 border rounded">
                        <p className="mb-2"><strong>Status Saat Ini:</strong> 
                            <OrderStatusBadge code={orderStatusCode}/>
                            {orderStatusCode === ORDER_STATUS_UNPAID && 
                                <a href={apiResponse?.xenditInvoiceUrl ?? ""}>(Bayar)</a>
                            }
                        </p>
                        <p className="mb-2"><strong>Tanggal Pesanan:</strong> {convertTimestampToDate(apiResponse?.createdAt)}</p>
                        <button className="btn btn-outline-secondary btn-sm mb-2" onClick={fetchData} disabled={detailApi.isLoading}>
                            Refresh Status
                        </button>
                        {[ORDER_STATUS_UNPAID, ORDER_STATUS_SHIPPED].includes(orderStatusCode) &&
                            <div className="mt-3">
                                <select 
                                    className="form-select mb-2" 
                                    value={newStatusCode} 
                                    onChange={(e) => setNewStatusCode(e.target.value)}
                                >
                                    <option value="">-</option>
                                    {orderStatusCode === ORDER_STATUS_UNPAID && <option value={ORDER_STATUS_CANCELED}>Dibatalkan</option>}
                                    {orderStatusCode === ORDER_STATUS_SHIPPED && <option value={ORDER_STATUS_DONE}>Selesai</option>}
                                </select>
                                <button 
                                    className="btn btn-primary w-100" 
                                    onClick={updateStatusHandler} 
                                    disabled={!newStatusCode || updateStatusApi.isLoading}>
                                    Perbarui Status
                                </button>
                            </div>
                        }
                    </div>
                </div>

                <div className="col-12">
                    <h3 className="h5 mb-3">Item Pesanan</h3>
                    <div className="table-responsive">
                        <table className="table site-blocks-table">
                            <thead>
                                <tr>
                                    <th>Produk</th>
                                    <th>Harga</th>
                                    <th>Kuantitas</th>
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map(item => (
                                    <tr key={item.id}>
                                        <td>{item.name}</td>
                                        <td>{formatToIDR(item.price)}</td>
                                        <td>{Number(item.quantity)}</td>
                                        <td>{formatToIDR(item.price * Number(item.quantity))}</td>
                                    </tr>
                                ))}
                                {/* <tr>
                                    <td>Celana Chino</td>
                                    <td>Rp150.000</td>
                                    <td>2</td>
                                    <td>Rp300.000</td>
                                </tr> */}
                                <tr>
                                    <td colSpan={3} className="text-end"><strong>Subtotal</strong></td>
                                    <td>{formatToIDR(totalPrice)}</td>
                                </tr>
                                <tr>
                                    <td colSpan={3} className="text-end"><strong>Total</strong></td>
                                    <td><strong>{formatToIDR(totalPrice)}</strong></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OrderDetailSection;
