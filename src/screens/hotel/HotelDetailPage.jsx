import hotelData from '../../data/hotelData.json';
import {
    Breadcrumbs,
    HotelHeader,
    HotelGallery,
    HotelOverview,
    HotelAmenities,
    AvailableRooms,
    HotelMap,
    HotelReviews
} from './components';

import styles from './HotelDetailPage.module.css';

export default function HotelDetailPage() {
    const hotel = hotelData;

    return (
        <div className={styles.page}>
            <div className={styles.headerPlaceholder}>[HEADER]</div>

            <main className={styles.main}>
                <Breadcrumbs />
                <HotelHeader
                    name={hotel.name}
                    rating={hotel.rating}
                    reviewsCount={hotel.reviewsCount}
                    address={hotel.address}
                    priceFrom={hotel.priceFrom}
                    starRating={hotel.starRating}
                />
                <HotelGallery images={hotel.gallery} />
                <HotelOverview overview={hotel.overview} />
                <AvailableRooms rooms={hotel.rooms} />
                <HotelMap hotelData={hotel} />
                <HotelAmenities amenities={hotel.amenities} />
                <HotelReviews
                    reviews={hotel.reviews}
                    overallRating={hotel.rating}
                    reviewsCount={hotel.reviewsCount}
                />
            </main>

            <div className={styles.footerPlaceholder}>[NEWSLETTER + FOOTER]</div>
        </div>
    );
}