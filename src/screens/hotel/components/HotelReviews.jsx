import React, { useState } from 'react';
import styles from './HotelReviews.module.css';
import ReviewModal from './ReviewModal';

export default function HotelReviews() {
    const [currentPage, setCurrentPage] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState('review');
    const [selectedReviewId, setSelectedReviewId] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');
    const totalPages = 3;

    const allReviews = [
        // Page 1
        {
            id: 1,
            name: "Omar Siphron",
            rating: 5.0,
            status: "Amazing",
            text: "Absolutely stunning hotel! The staff went above and beyond to make our stay memorable. The infinity pool overlooking the ocean was breathtaking, and the sunset views were simply magical. Can't wait to return!",
            avatar: "https://i.pravatar.cc/150?img=1"
        },
        {
            id: 2,
            name: "Cristofer Ekstrom Bothman",
            rating: 5.0,
            status: "Amazing",
            text: "Best vacation ever! The rooms were spotless and beautifully decorated. Breakfast buffet had an incredible variety. The spa treatments were heavenly. Perfect location near the beach. Highly recommend!",
            avatar: "https://i.pravatar.cc/150?img=12"
        },
        {
            id: 3,
            name: "Kaiya Lubin",
            rating: 4.5,
            status: "Excellent",
            text: "Wonderful experience overall. The concierge helped us plan amazing day trips. Room service was prompt and delicious. Only minor issue was the WiFi speed, but everything else was perfect. Great value for money!",
            avatar: "https://i.pravatar.cc/150?img=5"
        },
        {
            id: 4,
            name: "Erin Septimus",
            rating: 5.0,
            status: "Amazing",
            text: "This place exceeded all expectations! The attention to detail is remarkable. Loved the complimentary wine tasting and the cooking class. The beach access was convenient and the water sports were fantastic.",
            avatar: "https://i.pravatar.cc/150?img=8"
        },
        {
            id: 5,
            name: "Terry George",
            rating: 4.5,
            status: "Excellent",
            text: "Lovely stay with my family. The kids club kept our children entertained while we relaxed. The restaurant menu was diverse and accommodated dietary restrictions. Beautiful gardens to walk through. Will definitely come back!",
            avatar: "https://i.pravatar.cc/150?img=13"
        },
        // Page 2
        {
            id: 6,
            name: "Sarah Mitchell",
            rating: 5.0,
            status: "Amazing",
            text: "Perfect honeymoon destination! The romantic dinner on the beach was unforgettable. Our suite had a private balcony with ocean views. Staff remembered our names and preferences. Truly a five-star experience!",
            avatar: "https://i.pravatar.cc/150?img=9"
        },
        {
            id: 7,
            name: "James Rodriguez",
            rating: 4.0,
            status: "Very Good",
            text: "Great hotel with excellent facilities. The gym was well-equipped and the tennis courts were well-maintained. Breakfast could use more variety, but lunch and dinner were superb. Good location for exploring the area.",
            avatar: "https://i.pravatar.cc/150?img=14"
        },
        {
            id: 8,
            name: "Emily Chen",
            rating: 5.0,
            status: "Amazing",
            text: "Exceptional service from check-in to check-out! The room was upgraded as a surprise for my birthday. The live music in the evening created such a wonderful atmosphere. Every staff member was friendly and helpful.",
            avatar: "https://i.pravatar.cc/150?img=10"
        },
        {
            id: 9,
            name: "Michael O'Brien",
            rating: 4.5,
            status: "Excellent",
            text: "Fantastic resort for a relaxing getaway. The massage at the spa was incredible. Pool areas were never crowded. Cocktails at the beach bar were creative and delicious. Minor wait times at restaurant, but worth it!",
            avatar: "https://i.pravatar.cc/150?img=15"
        },
        {
            id: 10,
            name: "Lisa Anderson",
            rating: 5.0,
            status: "Amazing",
            text: "Everything was perfect! The housekeeping team did an amazing job. Loved the pillow menu and the luxurious bedding. The sunset cruise organized by the hotel was the highlight of our trip. Absolutely worth every penny!",
            avatar: "https://i.pravatar.cc/150?img=11"
        },
        // Page 3
        {
            id: 11,
            name: "David Thompson",
            rating: 4.5,
            status: "Excellent",
            text: "Impressive property with beautiful architecture. The infinity pool was stunning and the beach was pristine. Staff was attentive without being intrusive. The only downside was limited parking, but shuttle service was great.",
            avatar: "https://i.pravatar.cc/150?img=16"
        },
        {
            id: 12,
            name: "Jessica Martinez",
            rating: 5.0,
            status: "Amazing",
            text: "Best hotel I've ever stayed at! The attention to sustainability was impressive. Fresh flowers in the room daily, and the organic toiletries were lovely. The yoga classes on the beach at sunrise were magical!",
            avatar: "https://i.pravatar.cc/150?img=17"
        },
        {
            id: 13,
            name: "Robert Wilson",
            rating: 4.0,
            status: "Very Good",
            text: "Solid choice for a beach vacation. Rooms were spacious and clean. The all-inclusive package was good value. Entertainment program was fun. Would have liked more vegetarian options at dinner, but overall very satisfied.",
            avatar: "https://i.pravatar.cc/150?img=18"
        },
        {
            id: 14,
            name: "Amanda Foster",
            rating: 5.0,
            status: "Amazing",
            text: "Absolutely divine! Celebrated our anniversary here and it was perfect. The champagne and strawberries waiting in our room was a lovely touch. The couples massage was relaxing and the private cabanas were wonderful.",
            avatar: "https://i.pravatar.cc/150?img=19"
        },
        {
            id: 15,
            name: "Christopher Lee",
            rating: 4.5,
            status: "Excellent",
            text: "Wonderful resort with top-notch amenities. The snorkeling trip was amazing! Food quality was consistently high across all restaurants. Rooms could use USB charging ports, but that's a minor detail. Highly recommended!",
            avatar: "https://i.pravatar.cc/150?img=20"
        }
    ];

    const reviewsPerPage = 5;
    const startIndex = (currentPage - 1) * reviewsPerPage;
    const reviews = allReviews.slice(startIndex, startIndex + reviewsPerPage);

    const handleOpenReviewModal = () => {
        setModalType('review');
        setIsModalOpen(true);
    };

    const handleOpenReportModal = (reviewId) => {
        setModalType('report');
        setSelectedReviewId(reviewId);
        setIsModalOpen(true);
    };

    const handleSuccess = (message) => {
        setSuccessMessage(message);
        setTimeout(() => {
            setSuccessMessage('');
        }, 5000);
    };

    return (
        <div className={styles.reviewsContainer}>

            {successMessage && (
                <div className={styles.successMessage}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                    {successMessage}
                </div>
            )}

            <div className={styles.header}>
                <h2 className={styles.title}>Reviews</h2>
                <button className={styles.reviewButton} onClick={handleOpenReviewModal}>
                    Give your review
                </button>
            </div>

            <div className={styles.ratingSummary}>
                <div className={styles.ratingWrapper}>
                    <span className={styles.ratingScore}>4.2</span>
                    <div>
                        <div className={styles.ratingText}>Very good</div>
                        <div className={styles.verifiedReviews}>371 verified reviews</div>
                    </div>
                </div>
            </div>

            <div className={styles.reviewsList}>
                {reviews.map((review) => (
                    <div key={review.id} className={styles.reviewItem}>
                        <div className={styles.reviewContent}>
                            <img
                                src={review.avatar}
                                alt={review.name}
                                className={styles.avatar}
                            />
                            <div className={styles.reviewBody}>
                                <div className={styles.reviewHeader}>
                                    <div>
                                        <div className={styles.reviewMeta}>
                      <span className={styles.reviewRating}>
                        {review.rating} {review.status}
                      </span>
                                            <span className={styles.separator}>|</span>
                                            <span className={styles.reviewerName}>{review.name}</span>
                                        </div>
                                    </div>
                                    <button className={styles.flagButton} onClick={() => handleOpenReportModal(review.id)}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
                                            <line x1="4" y1="22" x2="4" y2="15"/>
                                        </svg>
                                    </button>
                                </div>
                                <p className={styles.reviewText}>
                                    {review.text}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className={styles.pagination}>
                <button
                    className={styles.paginationButton}
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                >
                    ‹
                </button>
                <span className={styles.paginationText}>
          {currentPage} of {totalPages}
        </span>
                <button
                    className={styles.paginationButton}
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                >
                    ›
                </button>
            </div>

            <ReviewModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                type={modalType}
                reviewId={selectedReviewId}
                onSuccess={handleSuccess}
            />
        </div>
    );
}