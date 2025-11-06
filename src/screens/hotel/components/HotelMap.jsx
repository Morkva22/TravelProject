import { useState } from 'react';
import styles from './HotelMap.module.css';

const HotelMap = ({ hotelData }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { address, coordinates } = hotelData;
    const { lat, lng } = coordinates;

    const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.654!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDAyJzIwLjgiTiAyOMKwNTknMTYuMSJF!5e0!3m2!1sen!2s!4v1234567890`;

    const openInGoogleMaps = () => {
        window.open(
            `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
            '_blank'
        );
    };

    return (
        <section className={styles.locationSection}>
            <h2 className={styles.title}>Location/Map</h2>

            <div className={styles.mapContainer}>
                <div className={styles.mapWrapper}>
                    <iframe
                        src={mapUrl}
                        className={styles.map}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Hotel Location Map"
                    />
                </div>

                <button
                    className={styles.viewButton}
                    onClick={openInGoogleMaps}
                >
                    View on google maps
                </button>
            </div>

            <div className={styles.addressInfo}>
                <svg
                    className={styles.locationIcon}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                        fill="currentColor"
                    />
                </svg>
                <span className={styles.address}>{address}</span>
            </div>

            {isModalOpen && (
                <div className={styles.modal} onClick={() => setIsModalOpen(false)}>
                    <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                        <button
                            className={styles.closeButton}
                            onClick={() => setIsModalOpen(false)}
                        >
                            ×
                        </button>
                        <iframe
                            src={mapUrl}
                            className={styles.modalMap}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Hotel Location Map - Full Screen"
                        />
                    </div>
                </div>
            )}
        </section>
    );
};

export default HotelMap;