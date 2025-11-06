import styles from './HotelHeader.module.css';

export default function HotelHeader({ name, rating, reviewsCount, address, priceFrom, starRating }) {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.info}>
                    <h1 className={styles.title}>
                        {name}
                        <span className={styles.starBadge}>
                            {starRating} 5 Star Hotel
                        </span>
                    </h1>

                    <div className={styles.address}>
                        <svg className={styles.locationIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
                        </svg>
                        {address}
                    </div>

                    <div className={styles.rating}>
                        <span className={styles.ratingValue}>{rating}</span>
                        <span className={styles.ratingLabel}>Very Good</span>
                        <span className={styles.reviewsCount}>{reviewsCount} reviews</span>
                    </div>
                </div>

                <div className={styles.actions}>
                    <div className={styles.price}>${priceFrom}<span className={styles.priceUnit}>/night</span></div>

                    <div className={styles.buttons}>
                        <button className={styles.likeBtn}>
                            <svg className={styles.iconSvg} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="currentColor" strokeWidth="2"/>
                            </svg>
                        </button>
                        <button className={styles.shareBtn}>
                            <svg className={styles.iconSvg} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" fill="currentColor"/>
                            </svg>
                        </button>
                        <button className={styles.bookBtn}>Book now</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
