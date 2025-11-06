import { Sparkles } from 'lucide-react';
import styles from './HotelOverview.module.css';

export default function HotelOverview({ overview }) {
    const { text, highlights } = overview;

    return (
        <>
            <hr className={styles.divider} />

            <div className={styles.overview}>
                <h2 className={styles.title}>Overview</h2>
                <p className={styles.text}>{text}</p>

                <div className={styles.highlights}>
                    <div className={styles.mainBadge}>
                        <div className={styles.rating}>4.2</div>
                        <div>
                            <div className={styles.label}>Very good</div>
                            <div className={styles.reviews}>371 reviews</div>
                        </div>
                    </div>

                    {highlights.map((item, i) => (
                        <div key={i} className={styles.badge}>
                            <Sparkles className={styles.star} />
                            <div className={styles.badgeText}>{item}</div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}