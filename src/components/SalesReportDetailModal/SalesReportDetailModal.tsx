import { useEffect, useState } from 'react';
import { useGetSalesReportDetail } from '../../hooks/useGetSalesReportDetail';

interface SalesReportDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  periodStart: string;
  periodEnd: string;
  periodLabel: string;
}

export const SalesReportDetailModal = ({
  isOpen,
  onClose,
  periodStart,
  periodEnd,
  periodLabel,
}: SalesReportDetailModalProps) => {
  const { data, loading, error, fetchDetail } = useGetSalesReportDetail();
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (isOpen && periodStart && periodEnd) {
      fetchDetail(periodStart, periodEnd);
      setExpandedRows(new Set());
    }
  }, [isOpen, periodStart, periodEnd]);

  const toggleRow = (index: number) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedRows(newExpanded);
  };

  if (!isOpen) return null;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; color: string }> = {
      paid: { label: 'Dibayar', color: 'warning' },
      shipped: { label: 'Dikirim', color: 'info' },
      done: { label: 'Selesai', color: 'success' },
    };
    const statusInfo = statusMap[status] || { label: status, color: 'secondary' };
    return (
      <span className={`badge bg-${statusInfo.color}`}>
        {statusInfo.label}
      </span>
    );
  };

  return (
    <div 
      className="modal fade show d-block" 
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <div 
        className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              Detail Laporan: {periodLabel}
            </h5>
            <button 
              type="button" 
              className="btn-close" 
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Memuat data...</p>
              </div>
            ) : error ? (
              <div className="alert alert-danger" role="alert">
                <i className="fas fa-exclamation-circle me-2"></i>
                Gagal memuat data: {error.message}
              </div>
            ) : data ? (
              <>
                <div className="row mb-4">
                  <div className="col-md-6">
                    <div className="card bg-light">
                      <div className="card-body">
                        <h6 className="card-subtitle mb-2 text-muted">Total Pesanan</h6>
                        <h3 className="card-title mb-0">{data.totalOrders || 0}</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="card bg-light">
                      <div className="card-body">
                        <h6 className="card-subtitle mb-2 text-muted">Total Penjualan</h6>
                        <h3 className="card-title mb-0">{formatCurrency(data.totalSales || 0)}</h3>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th style={{ width: '40px' }}></th>
                        <th>No. Pesanan</th>
                        <th>Pelanggan</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.items && data.items.length > 0 ? (
                        data.items.map((item, index) => (
                          <>
                            <tr key={index} style={{ cursor: 'pointer' }} onClick={() => toggleRow(index)}>
                              <td>
                                {item.products && item.products.length > 0 && (
                                  <i className={`fas fa-chevron-${expandedRows.has(index) ? 'down' : 'right'}`}></i>
                                )}
                              </td>
                              <td>{item.orderNumber}</td>
                              <td>{item.customerName}</td>
                              <td>{formatCurrency(item.total || 0)}</td>
                              <td>{getStatusBadge(item.status)}</td>
                            </tr>
                            {expandedRows.has(index) && item.products && item.products.length > 0 && (
                              <tr key={`${index}-detail`}>
                                <td></td>
                                <td colSpan={4}>
                                  <div className="bg-light p-3 rounded">
                                    <h6 className="mb-3"><i className="fas fa-box me-2"></i>Detail Produk</h6>
                                    <table className="table table-sm table-bordered mb-0">
                                      <thead className="table-light">
                                        <tr>
                                          <th>Nama Produk</th>
                                          <th style={{ width: '80px' }}>Jumlah</th>
                                          <th style={{ width: '150px' }}>Harga</th>
                                          <th style={{ width: '150px' }}>Subtotal</th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {item.products.map((product, pIndex) => (
                                          <tr key={pIndex}>
                                            <td>{product.productName}</td>
                                            <td className="text-center">{product.quantity}</td>
                                            <td className="text-end">{formatCurrency(product.price || 0)}</td>
                                            <td className="text-end fw-bold">{formatCurrency(product.subtotal || 0)}</td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="text-center py-4">
                            Tidak ada pesanan pada periode ini
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <div className="text-center py-5">
                <p className="text-muted">Tidak ada data</p>
              </div>
            )}
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
