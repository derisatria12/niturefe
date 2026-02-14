import { useState } from 'react';
import { getOrderClient } from '../api/grpc/client';
import { SalesReportDetailRequest, SalesReportDetailResponse } from '../../pb/order/order';

export const useGetSalesReportDetail = () => {
  const [data, setData] = useState<SalesReportDetailResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchDetail = async (periodStart: string, periodEnd: string) => {
    console.log('[useGetSalesReportDetail] Fetching with:', { periodStart, periodEnd });
    setLoading(true);
    setError(null);
    try {
      const req: SalesReportDetailRequest = {
        periodStart,
        periodEnd,
      };

      const { response } = await getOrderClient().getSalesReportDetail(req);
      console.log('[useGetSalesReportDetail] Response:', response);
      console.log('[useGetSalesReportDetail] Items count:', response.items?.length);
      console.log('[useGetSalesReportDetail] Total orders:', response.totalOrders);
      console.log('[useGetSalesReportDetail] Total sales:', response.totalSales);

      setData(response);
    } catch (err) {
      console.error('[useGetSalesReportDetail] Error:', err);
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fetchDetail };
};
