import LocationOnIcon from '@mui/icons-material/LocationOn';
import IconButton from '@mui/material/IconButton';
import { mock } from 'node:test';

import { MapContainer, TileLayer, useMap, Marker, Popup } from 'react-leaflet';

type loactionPointerParams = {
    name:string, 
    address: string, 
    hours:string, 
    phone:string,
    onClickHandle: (
            nameParam: string,
            addressParam: string,
            hoursParam: string,
            phoneParam: string
    ) => void
};

function LocationButton({name, address, hours, phone, onClickHandle} : loactionPointerParams) {
    return (
        <IconButton
            onClick={ (event: React.MouseEvent<HTMLElement>) =>
                onClickHandle(name, address, hours, phone)
            }
        >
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
    const mockInfo = [
        {
            name : "Fog",
            address : "20 avenue des Buttes de Coësmes",
            hours : "8h - 23h",
            phone : "non renseigné",
        },
        {
            name : "Ailleurs",
            address : "17 rue de pas par là",
            hours : "10h - 17h",
            phone : "02 02 02 02 02",
        },
        {
            name : "Une Boutique",
            address : "76 rue du manque d'inspiration",
            hours : "9h - 19h30",
            phone : "06 06 06 06 06",
        }
    ]
    return (
        <>
            <UserLocationButton />
            { mockInfo.map((index) => {
                return (<LocationButton 
                    name={index.name}
                    address={index.address}
                    hours={index.hours}
                    phone={index.phone}
                    onClickHandle={onClickHandle}
                />)
            })}
            {/* <MapContainer center={[51.505, -0.09]} zoom={13} scrollWheelZoom={false}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[51.505, -0.09]}>
                    <Popup>
                        A pretty CSS3 popup. <br /> Easily customizable.
                    </Popup>
                </Marker>
            </MapContainer> */}
            {/* Insérer carte intéractive, et balises */}
            {/* Les balises seront définies par une liste codée en dur */}
        </>
    )
}