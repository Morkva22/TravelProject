import React, { useState } from 'react';
import styles from './ReviewModal.module.css';

/**
 * ReviewModal Component
 *
 * Модальне вікно для написання відгуку або репорту
 *
 * Props:
 * @param {boolean} isOpen - чи відкрите модальне вікно
 * @param {function} onClose - функція закриття модального вікна
 * @param {string} type - тип модального вікна: 'review' або 'report'
 * @param {string} reviewId - ID відгуку (для репорту)
 * @param {function} onSuccess - функція для показу повідомлення про успіх
 */
export default function ReviewModal({ isOpen, onClose, type = 'review', reviewId = null, onSuccess }) {
    const [formData, setFormData] = useState({
        rating: 5,
        name: '',
        email: '',
        title: '',
        comment: '',
        reportReason: 'spam'
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (type === 'review') {
            console.log('Submitting review:', formData);
            onSuccess('Your review has been submitted successfully!');
        } else {
            console.log('Submitting report:', { reviewId, reason: formData.reportReason, comment: formData.comment });
            onSuccess('Report submitted. Thank you for helping us maintain quality.');
        }

        onClose();
        setFormData({
            rating: 5,
            name: '',
            email: '',
            title: '',
            comment: '',
            reportReason: 'spam'
        });
    };

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };


    return (
        <div className={styles.overlay} onClick={handleOverlayClick}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h2 className={styles.title}>
                        {type === 'review' ? 'Leave a Review' : 'Report Review'}
                    </h2>
                    <button className={styles.closeButton} onClick={onClose}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18"/>
                            <line x1="6" y1="6" x2="18" y2="18"/>
                        </svg>
                    </button>
                </div>

                <form className={styles.form} onSubmit={handleSubmit}>
                    {type === 'review' ? (
                        <>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Rating *</label>
                                <div className={styles.ratingInput}>
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            className={`${styles.star} ${star <= formData.rating ? styles.starActive : ''}`}
                                            onClick={() => setFormData({ ...formData, rating: star })}
                                        >
                                            ★
                                        </button>
                                    ))}
                                    <span className={styles.ratingText}>
                    {formData.rating}.0 {formData.rating >= 4 ? 'Amazing' : formData.rating >= 3 ? 'Good' : 'Average'}
                  </span>
                                </div>
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Your Name *</label>
                                <input
                                    type="text"
                                    className={styles.input}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    placeholder="Enter your name"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Email *</label>
                                <input
                                    type="email"
                                    className={styles.input}
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Review Title</label>
                                <input
                                    type="text"
                                    className={styles.input}
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    placeholder="Summarize your experience"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Your Review *</label>
                                <textarea
                                    className={styles.textarea}
                                    value={formData.comment}
                                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                                    required
                                    placeholder="Share your experience with this hotel..."
                                    rows="5"
                                />
                            </div>
                        </>
                    ) : (
                        <>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Reason for Report *</label>
                                <select
                                    className={styles.select}
                                    value={formData.reportReason}
                                    onChange={(e) => setFormData({ ...formData, reportReason: e.target.value })}
                                    required
                                >
                                    <option value="spam">Spam</option>
                                    <option value="offensive">Offensive content</option>
                                    <option value="fake">Fake review</option>
                                    <option value="inappropriate">Inappropriate</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Additional Details</label>
                                <textarea
                                    className={styles.textarea}
                                    value={formData.comment}
                                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                                    placeholder="Provide more details about why you're reporting this review..."
                                    rows="5"
                                />
                            </div>
                        </>
                    )}

                    <div className={styles.buttonGroup}>
                        <button type="button" className={styles.cancelButton} onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className={styles.submitButton}>
                            {type === 'review' ? 'Submit Review' : 'Submit Report'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}