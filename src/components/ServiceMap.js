'use client'

import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import styles from './ServiceMap.module.css'

// Fix for default marker icon in Next.js
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

export default function ServiceMap() {
    // Toronto coordinates
    const center = [43.6532, -79.3832]

    // Service coverage radius (in meters) - approximately 50km
    const coverageRadius = 50000

    return (
        <div className={styles.mapWrapper}>
            <MapContainer
                center={center}
                zoom={10}
                scrollWheelZoom={false}
                className={styles.map}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* Service coverage circle */}
                <Circle
                    center={center}
                    radius={coverageRadius}
                    pathOptions={{
                        color: '#007A33',
                        fillColor: '#007A33',
                        fillOpacity: 0.1,
                        weight: 2
                    }}
                />

                {/* Main office marker */}
                <Marker position={center}>
                    <Popup>
                        <div className={styles.popup}>
                            <strong>SFIG - Strategic Care Solutions</strong>
                            <p>Greater Toronto Area</p>
                            <p>Serving a 50km radius</p>
                        </div>
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    )
}
