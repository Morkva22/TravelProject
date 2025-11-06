import { useState } from 'react';
import styles from './HotelGallery.module.css';

export default function HotelGallery({ images }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openModal = (index = 0) => {
        setCurrentIndex(index);
        setIsModalOpen(true);
    };

    const closeModal = () => setIsModalOpen(false);

    const nextPhoto = () => setCurrentIndex((i) => (i + 1) % images.length);
    const prevPhoto = () => setCurrentIndex((i) => (i - 1 + images.length) % images.length);

    return (
        <>
            <div className={styles.gallery}>
                <div className={styles.main} onClick={() => openModal(0)}>
                    <img src={`/img/hotel/${images[0]}`} alt="Main" className={styles.mainImg} />
                </div>
                <div className={styles.thumbs}>
                    {images.slice(1, 5).map((img, i) => (
                        <img
                            key={i}
                            src={`/img/hotel/${img}`}
                            alt={`Photo ${i + 1}`}
                            className={styles.thumb}
                            onClick={() => openModal(i + 1)}
                        />
                    ))}
                </div>
                <button className={styles.viewAllBtn} onClick={() => openModal()}>
                    View all photos
                </button>
            </div>
            {isModalOpen && (
                <div className={styles.modal} onClick={closeModal}>
                    <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                        <button className={styles.closeBtn} onClick={closeModal}>
                            ×
                        </button>
                        <button className={styles.navBtn} onClick={prevPhoto}>
                            ❮
                        </button>
                        <img
                            src={`/img/hotel/${images[currentIndex]}`}
                            alt={`Photo ${currentIndex + 1}`}
                            className={styles.modalImg}
                        />
                        <button className={styles.navBtn} onClick={nextPhoto}>
                            ❯
                        </button>
                        <div className={styles.counter}>
                            {currentIndex + 1} / {images.length}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}