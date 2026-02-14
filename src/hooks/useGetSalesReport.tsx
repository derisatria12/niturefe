import { useEffect, useState } from 'react';
import { SalesReportRequest } from '../../pb/order/order';
import { getOrderClient } from '../api/grpc/client';

interface SalesReportItem {
  period: string;
  totalSales: number;
  totalOrders: number;
  productsSold: number;
  periodStart: string;
  periodEnd: string;
}

interface UseGetSalesReportReturn {
  data: SalesReportItem[] | null;
  loading: boolean;
  error: string | null;
  refetch: (periodType: string, limit: number) => void;
}

export const useGetSalesReport = (
  periodType: string = 'monthly',
  limit: number = 12
): UseGetSalesReportReturn => {
  const [data, setData] = useState<SalesReportItem[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [params, setParams] = useState({ periodType, limit });

  const fetchReport = async (pType: string, lmt: number) => {
    try {
      setLoading(true);
      setError(null);

      const orderClient = getOrderClient();
      const request: SalesReportRequest = {
        periodType: pType,
        limit: lmt,
      };

      const { response } = await orderClient.listSalesReport(request);

      if (response && response.items) {
        setData(
          response.items.map((item) => ({
            period: item.period || '',
            totalSales: item.totalSales || 0,
            totalOrders: Number(item.totalOrders) || 0,
            productsSold: Number(item.productsSold) || 0,
            periodStart: item.periodStart || '',
            periodEnd: item.periodEnd || '',
          }))
        );
      } else {
        setError('Failed to fetch sales report');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Sales report fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport(params.periodType, params.limit);
  }, [params]);

  const refetch = (periodType: string, limit: number) => {
    setParams({ periodType, limit });
  };

  return { data, loading, error, refetch };
};
