import showToast from '@src/utils/showToast';
import {useCallback, useEffect, useState} from 'react';
import OrderService from '@src/services/order.service';
import {useAppDispatch, useAppSelector} from '@src/store/hooks';
import ReviewService from '@src/services/review.service'; // Import the new service

interface Review {
  userId: string; // Or number, depending on your user ID type
  rating: number;
  reviewText: string;
  createdAt: string; // Or Date object
}

interface ProductWithReviews {
  item_code: string;
  image: string;
  // ... other product properties
  reviews: Review[];
}

function useOrdersState() {
  const {isAuthenticated, user} = useAppSelector(state => state.user);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [productsWithReviews, setProductsWithReviews] = useState<ProductWithReviews[]>([]);
  const customerId = user?.email || '';

  const getItemsForReview = useCallback(async () => {
    setLoading(true);
    try {
      const res = await ReviewService.getItemsListForReview({ username: customerId });
      if (res?.status_code === 200) {
        // Map the response to the ProductWithReviews format
        const products = res.data.map((item: any) => ({
          item_code: item.item_code,
          image: item.image,
          reviews: [], // Initialize with empty reviews
        }));
        // Fetch reviews for each product
        const productsWithReviewsPromises = products.map(async (product: any) => {
          try {
            const reviews = await ReviewService.getProductReviews({
              item_code: product.item_code,
              customer: customerId,
              start: 0, // You might need to adjust this based on your API
              end: 10, // You might need to adjust this based on your API
            });
            return {
              ...product,
              reviews: reviews.data || [], // Assuming reviews are in the 'data' field
            };
          } catch (error) {
            console.error(`Error fetching reviews for ${product.item_code}:`, error);
            return {
              ...product,
              reviews: [], // Default to empty array if there's an error
            };
          }
        });

        const productsWithReviews = await Promise.all(productsWithReviewsPromises);
        setProductsWithReviews(productsWithReviews);
      } else {
        throw new Error(res?.message || 'Failed to fetch items for review');
      }
    } catch (error) {
      showToast(error.message || 'Something went wrong');
      setProductsWithReviews([]);
    } finally {
      setLoading(false);
    }
  }, [customerId]);

  const addReview = async (productId: string, rating: number, reviewText: string) => {
    try {
      const newReview = await ReviewService.addProductReviews({
        item_code: productId,
        customer: customerId,
        title: '', // need to adjust this based on API
        rating: rating,
        comment: reviewText,
      });
      // Update the state with the new review
      setProductsWithReviews(prevProducts =>
        prevProducts.map(product =>
          product.item_code === productId
            ? { ...product, reviews: [...product.reviews, newReview.data] }
            : product
        )
      );
      showToast('Review submitted successfully!');
    } catch (error) {
      console.error('Error submitting review:', error);
      showToast('Failed to submit review.');
    }
  };

  useEffect(() => {
    getItemsForReview();
  }, [getItemsForReview]);

  return {
    loading,
    productsWithReviews,
    addReview,
  };
}

export default useOrdersState;