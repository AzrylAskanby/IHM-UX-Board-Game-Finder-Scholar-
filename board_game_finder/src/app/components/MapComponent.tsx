import LocationOnIcon from '@mui/icons-material/LocationOn';
import IconButton from '@mui/material/IconButton';

import { MapContainer, TileLayer, useMap, Marker, Popup } from 'react-leaflet';

function LocationButton() {
    return (
        <IconButton>
            <LocationOnIcon sx={{ color: '#210e01ff' }} fontSize='large' />
        </IconButton>
    )
}
function UserLocationButton() {
    return (
        <IconButton size='large' disabled>
            <LocationOnIcon sx={{ color: '#ff6600ff' }} fontSize='large' />
        </IconButton>
    )
}

export default function Map({
    onClickHandle,
}: {
    onClickHandle: (
        nameParam: string,
        addressParam: string,
        hoursParam: string,
        phoneParam: string
    ) => void;
}) {
    return (
        <>
            <LocationButton />
            <UserLocationButton />
            <MapContainer center={[51.505, -0.09]} zoom={13} scrollWheelZoom={false}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[51.505, -0.09]}>
                    <Popup>
                        A pretty CSS3 popup. <br /> Easily customizable.
                    </Popup>
                </Marker>
            </MapContainer>
            {/* Insérer carte intéractive, et balises */}
            {/* Les balises seront définies par une liste codée en dur */}
        </>
    )
}