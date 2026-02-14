import { useEffect, useState } from 'react';
import { TopProductsRequest, TopProductItem } from '../../pb/order/order';
import { getOrderClient } from '../api/grpc/client';

interface UseTopProductsReturn {
  data: TopProductItem[] | null;
  loading: boolean;
  error: string | null;
}

export const useGetTopProducts = (limit: number = 5): UseTopProductsReturn => {
  const [data, setData] = useState<TopProductItem[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTopProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const orderClient = getOrderClient();
        const request: TopProductsRequest = {
          limit: limit,
        };

        const { response } = await orderClient.getTopProducts(request);

        if (response && response.items) {
          setData(response.items);
        } else {
          setError('Failed to fetch top products');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Top products fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTopProducts();
  }, [limit]);

  return { data, loading, error };
};
