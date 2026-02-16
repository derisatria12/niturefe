import { GrpcWebFetchTransport } from '@protobuf-ts/grpcweb-transport';
import { ReviewServiceClient } from '../pb/review/review.client';
import {
  CreateReviewRequest,
  CreateReviewResponse,
  ListReviewsByProductRequest,
  ListReviewsByProductResponse,
  GetReviewStatsRequest,
  GetReviewStatsResponse,
} from '../pb/review/review';
//"http://localhost:8080", untuk build lokal 
const BASE_URL = import.meta.env.VITE_GRPC_WEB_URL || 'http://localhost:8080';

const transport = new GrpcWebFetchTransport({
  baseUrl: BASE_URL,
});

const client = new ReviewServiceClient(transport);

export const reviewApi = {
  /**
   * Create a new review (requires authentication)
   */
  async createReview(
    productId: string,
    rating: number,
    comment: string,
    token: string
  ): Promise<CreateReviewResponse> {
    const request: CreateReviewRequest = {
      productId,
      rating,
      comment,
    };

    const { response } = await client.createReview(request, {
      meta: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response;
  },

  /**
   * List reviews for a specific product (public)
   */
  async listReviewsByProduct(
    productId: string,
    page: number = 1,
    itemsPerPage: number = 10
  ): Promise<ListReviewsByProductResponse> {
    const request: ListReviewsByProductRequest = {
      productId,
      pagination: {
        currentPage: page,
        itemPerPage: itemsPerPage,
      },
    };

    const { response } = await client.listReviewsByProduct(request);
    return response;
  },

  /**
   * Get review statistics for a product (public)
   */
  async getReviewStats(productId: string): Promise<GetReviewStatsResponse> {
    const request: GetReviewStatsRequest = {
      productId,
    };

    const { response } = await client.getReviewStats(request);
    return response;
  },
};

export default reviewApi;
