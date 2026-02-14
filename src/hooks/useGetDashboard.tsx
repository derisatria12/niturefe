import { useEffect, useState } from 'react';
import { DashboardRequest } from '../../pb/order/order';
import { getOrderClient } from '../api/grpc/client';

interface DashboardData {
  totalRevenue: number;
  totalOrders: number;
  avgOrder: number;
  productsSold: number;
}

interface UseGetDashboardReturn {
  data: DashboardData | null;
  loading: boolean;
  error: string | null;
}

export const useGetDashboard = (months: number = 6): UseGetDashboardReturn => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const orderClient = getOrderClient();
        const request: DashboardRequest = {
          months: months,
        };

        const { response } = await orderClient.getDashboard(request);

        if (response) {
          setData({
            totalRevenue: response.totalRevenue || 0,
            totalOrders: Number(response.totalOrders) || 0,
            avgOrder: response.avgOrder || 0,
            productsSold: Number(response.productsSold) || 0,
          });
        } else {
          setError('Failed to fetch dashboard data');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [months]);

  return { data, loading, error };
};
