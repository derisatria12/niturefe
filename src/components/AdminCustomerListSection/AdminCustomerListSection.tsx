import { useState } from 'react';
import { useGetCustomers } from '../../hooks/useGetCustomers';
import Pagination from '../Pagination/Pagination';

function AdminCustomerListSection() {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const { data, pagination, loading, error } = useGetCustomers(currentPage, itemsPerPage);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-danger" role="alert">
                Error: {error}
            </div>
        );
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="section-title">Daftar Pelanggan</h2>
                {pagination && (
                    <div className="text-muted">
                        Total: {pagination.totalItemCount} pelanggan
                    </div>
                )}
            </div>

            {data && data.length > 0 ? (
                <>
                    <div className="table-responsive">
                        <table className="table site-blocks-table">
                            <thead>
                                <tr>
                                    <th>Nama</th>
                                    <th>Email</th>
                                    <th>Total Pembelian</th>
                                    <th>Tanggal Bergabung</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map((customer) => (
                                    <tr key={customer.id}>
                                        <td>{customer.fullName}</td>
                                        <td>{customer.email}</td>
                                        <td>{formatCurrency(customer.totalPurchase)}</td>
                                        <td>{customer.joinedAt}</td>
                                        <td>
                                            <span
                                                className={`badge ${
                                                    customer.status === 'active'
                                                        ? 'bg-success'
                                                        : 'bg-secondary'
                                                }`}
                                            >
                                                {customer.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {pagination && pagination.totalPageCount > 1 && (
                        <Pagination
                            currentPage={currentPage}
                            totalPages={pagination.totalPageCount}
                            onPageChange={handlePageChange}
                        />
                    )}
                </>
            ) : (
                <div className="alert alert-info" role="alert">
                    Belum ada data pelanggan
                </div>
            )}
        </div>
    );
}

export default AdminCustomerListSection;
