import { useState } from 'react';
import {
    Waves,
    Dumbbell,
    Wine,
    Wifi,
    Sparkles,
    UtensilsCrossed,
    BedDouble,
    Coffee,
    Plane,
    Users,
    Cigarette,
    Clock,
    HelpCircle,
    Shirt,
    Briefcase,
    Building,
    PawPrint,
    Car,
    Trees,
    Home,
    Flame,
    Wind,
    Thermometer,
    Volume2,
    ArrowUp,
    Shield,
    Luggage,
    DollarSign,
    MapPin,
    Ticket,
    CheckCircle,
    Bike
} from 'lucide-react';
import styles from './HotelAmenities.module.css';

const amenitiesData = [
    { id: 1, name: 'Outdoor pool', icon: Waves },
    { id: 2, name: 'Indoor pool', icon: Waves },
    { id: 3, name: 'Spa and wellness center', icon: Sparkles },
    { id: 4, name: 'Restaurant', icon: UtensilsCrossed },
    { id: 5, name: 'Room service', icon: BedDouble },
    { id: 6, name: 'Fitness center', icon: Dumbbell },
    { id: 7, name: 'Bar/Lounge', icon: Wine },
    { id: 8, name: 'Free Wi-Fi', icon: Wifi },
    { id: 9, name: 'Tea/coffee machine', icon: Coffee },
    // Додаткові зручності
    { id: 10, name: 'Airport transfer', icon: Plane, hidden: true },
    { id: 11, name: 'Family rooms', icon: Users, hidden: true },
    { id: 12, name: 'Non-smoking rooms', icon: Cigarette, hidden: true },
    { id: 13, name: '24-hour front desk', icon: Clock, hidden: true },
    { id: 14, name: 'Concierge service', icon: HelpCircle, hidden: true },
    { id: 15, name: 'Laundry service', icon: Shirt, hidden: true },
    { id: 16, name: 'Business center', icon: Briefcase, hidden: true },
    { id: 17, name: 'Meeting rooms', icon: Building, hidden: true },
    { id: 18, name: 'Pet friendly', icon: PawPrint, hidden: true },
    { id: 19, name: 'Parking', icon: Car, hidden: true },
    { id: 20, name: 'Garden', icon: Trees, hidden: true },
    { id: 21, name: 'Terrace', icon: Home, hidden: true },
    { id: 22, name: 'BBQ facilities', icon: Flame, hidden: true },
    { id: 23, name: 'Air conditioning', icon: Wind, hidden: true },
    { id: 24, name: 'Heating', icon: Thermometer, hidden: true },
    { id: 25, name: 'Soundproof rooms', icon: Volume2, hidden: true },
    { id: 26, name: 'Elevator', icon: ArrowUp, hidden: true },
    { id: 27, name: 'Safety deposit box', icon: Shield, hidden: true },
    { id: 28, name: 'Luggage storage', icon: Luggage, hidden: true },
    { id: 29, name: 'Currency exchange', icon: DollarSign, hidden: true },
    { id: 30, name: 'Tour desk', icon: MapPin, hidden: true },
    { id: 31, name: 'Ticket service', icon: Ticket, hidden: true },
    { id: 32, name: 'Express check-in/out', icon: CheckCircle, hidden: true },
    { id: 33, name: 'Bicycle rental', icon: Bike, hidden: true },
];

export default function HotelAmenities() {
    const [showAll, setShowAll] = useState(false);

    const visibleAmenities = amenitiesData.filter(a => !a.hidden);
    const hiddenAmenities = amenitiesData.filter(a => a.hidden);
    const displayedAmenities = showAll
        ? amenitiesData
        : visibleAmenities;

    return (
        <section className={styles.amenitiesSection}>
            <h2 className={styles.title}>Amenities</h2>

            <div className={styles.amenitiesGrid}>
                {displayedAmenities.map((amenity) => {
                    const Icon = amenity.icon;
                    return (
                        <div key={amenity.id} className={styles.amenityItem}>
                            {Icon && <Icon className={styles.icon} size={20} strokeWidth={1.5} />}
                            <span className={styles.amenityName}>{amenity.name}</span>
                        </div>
                    );
                })}
            </div>

            {hiddenAmenities.length > 0 && (
                <button
                    className={styles.showMoreBtn}
                    onClick={() => setShowAll(!showAll)}
                >
                    {showAll ? 'Show less' : `+${hiddenAmenities.length} more`}
                </button>
            )}
        </section>
    );
}