import { useEffect, useState } from 'react';
import { CustomerSegmentationRequest } from '../../pb/order/order';
import { getOrderClient } from '../api/grpc/client';

interface CustomerSegmentationData {
  newCustomers: number;
  regularCustomers: number;
  premiumCustomers: number;
}

interface UseGetCustomerSegmentationReturn {
  data: CustomerSegmentationData | null;
  loading: boolean;
  error: string | null;
}

export const useGetCustomerSegmentation = (): UseGetCustomerSegmentationReturn => {
  const [data, setData] = useState<CustomerSegmentationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSegmentation = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const orderClient = getOrderClient();
        const request: CustomerSegmentationRequest = {};

        const { response } = await orderClient.getCustomerSegmentation(request);

        if (response) {
          setData({
            newCustomers: Number(response.newCustomers) || 0,
            regularCustomers: Number(response.regularCustomers) || 0,
            premiumCustomers: Number(response.premiumCustomers) || 0,
          });
        } else {
          setError('Failed to fetch customer segmentation data');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Customer segmentation fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSegmentation();
  }, []);

  return { data, loading, error };
};
