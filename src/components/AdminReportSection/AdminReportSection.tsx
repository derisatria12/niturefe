import { useState } from 'react'
import useSortableHeader from '../../hooks/useSortableHeader';
import SortableHeader from '../SortableHeader/SortableHeader';
import { useGetDashboard } from '../../hooks/useGetDashboard';
import { useGetSalesReport } from '../../hooks/useGetSalesReport';
import { SalesReportDetailModal } from '../SalesReportDetailModal';
import { getOrderClient } from '../../api/grpc/client';

function AdminSalesReportSection() {
    const { handleSort, sortConfig } = useSortableHeader();
    const [selectedPeriod, setSelectedPeriod] = useState('monthly');
    const [limit, setLimit] = useState(12);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedPeriodDetail, setSelectedPeriodDetail] = useState({ 
        start: '', 
        end: '', 
        label: '' 
    });
    
    const { data: dashboardData, loading: dashboardLoading } = useGetDashboard(6);
    const { data: reportData, loading: reportLoading, refetch } = useGetSalesReport(selectedPeriod, limit);
    
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(value);
    };

    const handlePeriodChange = (period: string) => {
        setSelectedPeriod(period);
        let newLimit = 12;
        switch(period) {
            case 'daily':
                newLimit = 30;
                break;
            case 'weekly':
                newLimit = 12;
                break;
            case 'monthly':
                newLimit = 12;
                break;
            case 'yearly':
                newLimit = 5;
                break;
        }
        setLimit(newLimit);
        refetch(period, newLimit);
    };

    const handleViewDetail = (item: any) => {
        setSelectedPeriodDetail({
            start: item.periodStart,
            end: item.periodEnd,
            label: item.period
        });
        setModalOpen(true);
    };

    const handleExport = async () => {
        if (!reportData) return;
        
        // Format detailed untuk daily dan weekly - include product details
        if (selectedPeriod === 'daily' || selectedPeriod === 'weekly') {
            try {
                // Fetch detail data untuk semua periode
                const detailPromises = reportData.map(item => {
                    const req = {
                        periodStart: item.periodStart,
                        periodEnd: item.periodEnd,
                    };
                    return getOrderClient().getSalesReportDetail(req);
                });
                
                const detailResults = await Promise.all(detailPromises);
                
                // Extract response from gRPC wrapper
                const responses = detailResults.map(r => r.response);
                
                console.log('Detail results:', detailResults);
                console.log('Responses:', responses);
                console.log('First response items:', responses[0]?.items?.length);
                
                // Build CSV dengan format detailed (satu baris per produk)
                const csvRows = [
                    ['Periode', 'Tanggal', 'Total Penjualan', 'No. Order', 'Produk', 'Jumlah', 'Subtotal']
                ];
                
                responses.forEach((result, periodIndex) => {
                    const periodLabel = reportData[periodIndex].period;
                    const periodDate = reportData[periodIndex].periodStart;
                    const periodTotal = reportData[periodIndex].totalSales;
                    
                    
                    console.log('Processing period:', periodLabel, 'result:', result);
                    result.items?.forEach(order => {
                        console.log('Order:', order.orderNumber, 'Products:', order.products?.length);
                        if (order.products && order.products.length > 0) {
                            order.products.forEach(product => {
                                csvRows.push([
                                    periodLabel,
                                    periodDate,
                                    periodTotal.toString(),
                                    order.orderNumber,
                                    product.productName,
                                    product.quantity.toString(),
                                    product.subtotal.toString()
                                ]);
                            });
                        } else {
                            // Order tanpa detail produk
                            csvRows.push([
                                periodLabel,
                                periodDate,
                                periodTotal.toString(),
                                order.orderNumber,
                                '-',
                                '0',
                                order.total.toString()
                            ]);
                        }
                    });
                });
                
                // Use semicolon delimiter for Excel Indonesia
                
                console.log('CSV Rows:', csvRows.length, 'rows:', csvRows.slice(0, 3));
                const csvContent = csvRows.map(row => 
                    row.map(cell => {
                        const cellStr = String(cell);
                        if (cellStr.includes(';') || cellStr.includes('"') || cellStr.includes('\n')) {
                            return '"' + cellStr.replace(/"/g, '""') + '"';
                        }
                        return cellStr;
                    }).join(';')
                ).join('\r\n');
                
                const BOM = '\uFEFF';
                const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `laporan-penjualan-detailed-${selectedPeriod}-${new Date().toISOString().split('T')[0]}.csv`;
                a.click();
                window.URL.revokeObjectURL(url);
            } catch (error) {
                console.error('Export error:', error);
                alert('Gagal export data. Silakan coba lagi.');
            }
        } else {
            // Format summary untuk monthly dan yearly (seperti sebelumnya)
            const formatCurrency = (value: number) => {
                return new Intl.NumberFormat('id-ID', {
                    minimumFractionDigits: 0,
                }).format(value);
            };
            
            const rows = [
                ['Periode', 'Tanggal Mulai', 'Tanggal Akhir', 'Total Penjualan', 'Jumlah Order', 'Produk Terjual'],
                ...reportData.map(item => [
                    item.period,
                    item.periodStart,
                    item.periodEnd,
                    formatCurrency(item.totalSales),
                    item.totalOrders.toString(),
                    item.productsSold.toString()
                ])
            ];
            
            const csvContent = rows.map(row => 
                row.map(cell => {
                    const cellStr = String(cell);
                    if (cellStr.includes(';') || cellStr.includes('"') || cellStr.includes('\n')) {
                        return '"' + cellStr.replace(/"/g, '""') + '"';
                    }
                    return cellStr;
                }).join(';')
            ).join('\r\n');
            
            const BOM = '\uFEFF';
            const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `laporan-penjualan-${selectedPeriod}-${new Date().toISOString().split('T')[0]}.csv`;
            a.click();
            window.URL.revokeObjectURL(url);
        }
    };

        return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="section-title">Laporan Penjualan</h2>
                <div className="d-flex align-items-center gap-2">
                    <select
                        className="form-select"
                        value={selectedPeriod}
                        onChange={(e) => handlePeriodChange(e.target.value)}
                        style={{ minWidth: '150px' }}
                    >
                        <option value="daily">Harian</option>
                        <option value="weekly">Mingguan</option>
                        <option value="monthly">Bulanan</option>
                        <option value="yearly">Tahunan</option>
                    </select>
                    <button 
                        className="btn btn-success d-flex align-items-center"
                        onClick={handleExport} 
                        disabled={reportLoading || !reportData}
                    >
                        <i className="fas fa-download me-2"></i> <span>Export</span>
                    </button>
                </div>
            </div>

            <div className="row mb-4">
                <div className="col-md-3">
                    <div className="card">
                        <div className="card-body">
                            <h6 className="card-subtitle mb-2 text-muted">Total Pendapatan</h6>
                            <h3 className="card-title" style={{ whiteSpace: 'nowrap', fontSize: '1.25rem' }}>{dashboardLoading ? 'Loading...' : formatCurrency(dashboardData?.totalRevenue || 0)}</h3>
                            <p className="card-text text-success">
                                <i className="fas fa-arrow-up"></i> 6 bulan terakhir
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <div className="card-body">
                            <h6 className="card-subtitle mb-2 text-muted">Total Order</h6>
                            <h3 className="card-title" style={{ whiteSpace: 'nowrap', fontSize: '1.25rem' }}>{dashboardLoading ? 'Loading...' : dashboardData?.totalOrders || 0}</h3>
                            <p className="card-text text-success">
                                <i className="fas fa-arrow-up"></i> Total pesanan
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <div className="card-body">
                            <h6 className="card-subtitle mb-2 text-muted">Rata-rata Order</h6>
                            <h3 className="card-title" style={{ whiteSpace: 'nowrap', fontSize: '1.25rem' }}>{dashboardLoading ? 'Loading...' : formatCurrency(dashboardData?.avgOrder || 0)}</h3>
                            <p className="card-text text-success">
                                <i className="fas fa-arrow-up"></i> Nilai rata-rata
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <div className="card-body">
                            <h6 className="card-subtitle mb-2 text-muted">Produk Terjual</h6>
                            <h3 className="card-title" style={{ whiteSpace: 'nowrap', fontSize: '1.25rem' }}>{dashboardLoading ? 'Loading...' : dashboardData?.productsSold || 0}</h3>
                            <p className="card-text text-success">
                                <i className="fas fa-arrow-up"></i> Total produk
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="table-responsive">
                <table className="table site-blocks-table">
                    <thead>
                        <tr>
                            <SortableHeader label="Periode" sortKey="period" currentSort={sortConfig} onSort={handleSort} />
                            <SortableHeader label="Total Penjualan" sortKey="totalSales" currentSort={sortConfig} onSort={handleSort} />
                            <SortableHeader label="Jumlah Order" sortKey="totalOrders" currentSort={sortConfig} onSort={handleSort} />
                            <SortableHeader label="Produk Terjual" sortKey="productsSold" currentSort={sortConfig} onSort={handleSort} />
                            <th>Detail</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reportLoading ? (
                            <tr>
                                <td colSpan={5} className="text-center py-4">
                                    <div className="spinner-border" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                </td>
                            </tr>
                        ) : !reportData || reportData.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="text-center py-4">
                                    Tidak ada data
                                </td>
                            </tr>
                        ) : (
                            reportData.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.period}</td>
                                    <td>{formatCurrency(item.totalSales)}</td>
                                    <td>{item.totalOrders}</td>
                                    <td>{item.productsSold}</td>
                                    <td>
                                        <button 
                                            className="btn btn-sm btn-primary"
                                            onClick={() => handleViewDetail(item)}
                                        >
                                            <i className="fas fa-eye me-1"></i>
                                            Lihat Detail
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <SalesReportDetailModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                periodStart={selectedPeriodDetail.start}
                periodEnd={selectedPeriodDetail.end}
                periodLabel={selectedPeriodDetail.label}
            />
        </div>
    );
}

export default AdminSalesReportSection;
