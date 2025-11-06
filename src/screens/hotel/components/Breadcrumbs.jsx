import styles from './Breadcrumbs.module.css';

export default function Breadcrumbs() {
    return (
        <nav className={styles.breadcrumbs}>
            <a href="/" className={styles.link}>Turkey</a>
            <span className={styles.separator}>›</span>
            <a href="/istanbul" className={styles.link}>Istanbul</a>
            <span className={styles.separator}>›</span>
            <span className={styles.current}>CVK Park Bosphorus Hotel Istanbul</span>
        </nav>
    );
}