import { useState } from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { useGetDashboard } from '../../hooks/useGetDashboard';
import { useGetSalesReport } from '../../hooks/useGetSalesReport';
import { useGetTopProducts } from '../../hooks/useGetTopProducts';
import { useGetCustomerSegmentation } from '../../hooks/useGetCustomerSegmentation';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

function AdminDashboardSection() {
    const [months] = useState(6);
    const { data: dashboardData, loading: dashboardLoading } = useGetDashboard(months);
    const { data: reportData, loading: reportLoading } = useGetSalesReport('monthly', 12);
    const { data: topProductsData, loading: topProductsLoading } = useGetTopProducts(5);
    const { data: segmentationData, loading: segmentationLoading } = useGetCustomerSegmentation();

    // Format currency
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(value);
    };

    // Prepare sales chart data
    const salesData = {
        labels: reportData?.map(item => item.period) || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Penjualan',
            data: reportData?.map(item => item.totalSales) || [45750000, 52250000, 27750000, 38500000, 42750000, 55000000],
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.1
        }]
    };

    // Prepare product data from API or fallback to dummy
    const productData = {
        labels: topProductsData?.map(item => item.name) || ['Kursi Nordic', 'Meja Makan', 'Sofa Modern', 'Lemari Pakaian', 'Rak Buku'],
        datasets: [{
            label: 'Produk Terlaris',
            data: topProductsData?.map(item => Number(item.soldCount)) || [65, 45, 38, 24, 18],
            backgroundColor: [
                'rgba(255, 99, 132, 0.5)',
                'rgba(54, 162, 235, 0.5)',
                'rgba(255, 206, 86, 0.5)',
                'rgba(75, 192, 192, 0.5)',
                'rgba(153, 102, 255, 0.5)',
            ],
        }]
    };

    // Customer segmentation data - REAL DATA from API
    const customerData = {
        labels: ['Baru', 'Reguler', 'Premium'],
        datasets: [{
            data: [
                segmentationData?.newCustomers || 0,
                segmentationData?.regularCustomers || 0,
                segmentationData?.premiumCustomers || 0
            ],
            backgroundColor: [
                'rgba(255, 99, 132, 0.5)',
                'rgba(54, 162, 235, 0.5)',
                'rgba(255, 206, 86, 0.5)',
            ],
        }]
    };

    // Calculate total customers for percentage display
    const totalCustomers = (segmentationData?.newCustomers || 0) + 
                          (segmentationData?.regularCustomers || 0) + 
                          (segmentationData?.premiumCustomers || 0);

    return (
        <div>
            <h2 className="section-title mb-4">Dashboard Penjualan</h2>

            {/* Summary Cards */}
            <div className="row mb-4 g-3">
                <div className="col-lg-3 col-md-6">
                    <div className="card bg-primary text-white h-100">
                        <div className="card-body">
                            <h6>Penjualan Total</h6>
                            <div style={{ fontSize: '1.1rem', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{dashboardLoading ? 'Loading...' : formatCurrency(dashboardData?.totalRevenue || 0)}</div>
                            <p className="mb-0 mt-1">Periode {months} bulan</p>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6">
                    <div className="card bg-success text-white h-100">
                        <div className="card-body">
                            <h6>Order Baru</h6>
                            <h3>{dashboardLoading ? 'Loading...' : dashboardData?.totalOrders || 0}</h3>
                            <p className="mb-0">Total pesanan</p>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6">
                    <div className="card bg-info text-white h-100">
                        <div className="card-body">
                            <h6>Rata-rata Order</h6>
                            <div style={{ fontSize: '1.1rem', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{dashboardLoading ? 'Loading...' : formatCurrency(dashboardData?.avgOrder || 0)}</div>
                            <p className="mb-0 mt-1">Nilai rata-rata</p>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6">
                    <div className="card bg-warning text-white h-100">
                        <div className="card-body">
                            <h6>Produk Terjual</h6>
                            <h3>{dashboardLoading ? 'Loading...' : dashboardData?.productsSold || 0}</h3>
                            <p className="mb-0">Total produk</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="row mb-4">
                <div className="col-md-8">
                    <div className="card">
                        <div className="card-body">
                            <h5 className="card-title">Grafik Penjualan</h5>
                            {reportLoading ? (
                                <p>Loading chart...</p>
                            ) : (
                                <Line data={salesData} options={{
                                    responsive: true,
                                    plugins: {
                                        legend: {
                                            position: 'top' as const,
                                        },
                                    }
                                }} />
                            )}
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card">
                        <div className="card-body">
                            <h5 className="card-title">Segmentasi Pelanggan</h5>
                            {segmentationLoading ? (
                                <p>Loading...</p>
                            ) : (
                                <>
                                    <Doughnut data={customerData} />
                                    <div className="mt-3">
                                        <small className="text-muted">
                                            <strong>Total Pelanggan: {totalCustomers}</strong>
                                        </small>
                                        <ul className="list-unstyled mt-2" style={{ fontSize: '0.9rem' }}>
                                            <li>�� Baru: {segmentationData?.newCustomers || 0} ({totalCustomers > 0 ? Math.round((segmentationData?.newCustomers || 0) / totalCustomers * 100) : 0}%)</li>
                                            <li>⭐ Reguler: {segmentationData?.regularCustomers || 0} ({totalCustomers > 0 ? Math.round((segmentationData?.regularCustomers || 0) / totalCustomers * 100) : 0}%)</li>
                                            <li>💎 Premium: {segmentationData?.premiumCustomers || 0} ({totalCustomers > 0 ? Math.round((segmentationData?.premiumCustomers || 0) / totalCustomers * 100) : 0}%)</li>
                                        </ul>
                                        <small className="text-muted" style={{ fontSize: '0.75rem' }}>
                                            <em>Baru: 1 order | Reguler: 2-4 order | Premium: ≥5 order atau ≥Rp 10jt</em>
                                        </small>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-md-12">
                    <div className="card">
                        <div className="card-body">
                            <h5 className="card-title">Produk Terlaris</h5>
                            {topProductsLoading ? (
                                <p>Loading chart...</p>
                            ) : (
                                <Bar data={productData} options={{
                                    responsive: true,
                                    plugins: {
                                        legend: {
                                            position: 'top' as const,
                                        },
                                    }
                                }} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboardSection;
