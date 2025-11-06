import styles from './AvailableRooms.module.css';

export default function AvailableRooms({ rooms }) {
    return (
        <>
            <hr className={styles.divider} />

            <div className={styles.container}>
                <h2 className={styles.title}>Available Rooms</h2>

                <div className={styles.roomsList}>
                    {rooms.map((room, index) => (
                        <div key={index} className={styles.roomCard}>
                            <img
                                src={`/img/hotel/${room.image}`}
                                alt={room.name}
                                className={styles.roomImage}
                            />

                            <div className={styles.roomInfo}>
                                <h3 className={styles.roomName}>{room.name}</h3>
                            </div>

                            <div className={styles.priceSection}>
                                <div className={styles.price}>
                                    <span className={styles.amount}>${room.price}</span>
                                    <span className={styles.period}>/night</span>
                                </div>
                                <button className={styles.bookButton}>Book now</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}