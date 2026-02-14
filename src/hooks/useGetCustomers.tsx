import { useEffect, useState } from 'react';
import { ListCustomersRequest } from '../../pb/order/order';
import { getOrderClient } from '../api/grpc/client';

export interface CustomerItem {
  id: string;
  fullName: string;
  email: string;
  totalPurchase: number;
  joinedAt: string;
  status: string;
}

interface PaginationResponse {
  currentPage: number;
  totalPageCount: number;
  itemPerPage: number;
  totalItemCount: number;
}

interface UseGetCustomersReturn {
  data: CustomerItem[] | null;
  pagination: PaginationResponse | null;
  loading: boolean;
  error: string | null;
  refetch: (page: number, itemPerPage: number) => void;
}

export const useGetCustomers = (
  initialPage: number = 1,
  initialItemPerPage: number = 10
): UseGetCustomersReturn => {
  const [data, setData] = useState<CustomerItem[] | null>(null);
  const [pagination, setPagination] = useState<PaginationResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [params, setParams] = useState({ page: initialPage, itemPerPage: initialItemPerPage });

  const fetchCustomers = async (page: number, itemPerPage: number) => {
    try {
      setLoading(true);
      setError(null);

      const orderClient = getOrderClient();
      const request: ListCustomersRequest = {
        pagination: {
          currentPage: page,
          itemPerPage: itemPerPage,
        },
      };

      const { response } = await orderClient.listCustomers(request);

      if (response && response.items) {
        setData(
          response.items.map((item) => ({
            id: item.id || '',
            fullName: item.fullName || '',
            email: item.email || '',
            totalPurchase: item.totalPurchase || 0,
            joinedAt: item.joinedAt || '',
            status: item.status || 'active',
          }))
        );

        if (response.pagination) {
          setPagination({
            currentPage: response.pagination.currentPage || 1,
            totalPageCount: response.pagination.totalPageCount || 1,
            itemPerPage: response.pagination.itemPerPage || 10,
            totalItemCount: response.pagination.totalItemCount || 0,
          });
        }
      } else {
        setError('Failed to fetch customers');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Customers fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers(params.page, params.itemPerPage);
  }, [params]);

  const refetch = (page: number, itemPerPage: number) => {
    setParams({ page, itemPerPage });
  };

  return { data, pagination, loading, error, refetch };
};
