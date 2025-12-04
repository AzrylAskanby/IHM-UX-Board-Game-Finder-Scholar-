import LocationOnIcon from '@mui/icons-material/LocationOn';
import { SvgIcon, SvgIconProps } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import { info } from 'console';
import L, { LatLngExpression, LatLngTuple } from 'leaflet';
import ReactDOMServer from 'react-dom/server';
// import { useEffect } from "react";

import { MapContainer, TileLayer, useMap, Marker, Popup } from 'react-leaflet';

type loactionPointerParams = {
    name: string,
    address: string,
    hours: string,
    phone: string,
    onClickHandle: (
        nameParam: string,
        addressParam: string,
        hoursParam: string,
        phoneParam: string
    ) => void
};

type locationMarkerParams = {
    name: string,
    address: string,
    hours: string,
    phone: string,
    position: number[],
    onClickHandle: (
        nameParam: string,
        addressParam: string,
        hoursParam: string,
        phoneParam: string
    ) => void
};

const PositionIcon = L.icon({
    iconUrl: 'board_game_finder/public/noun-location-4775289.png',
    iconSize: [60, 60], // size of the icon
    iconAnchor: [22, 94], // point of the icon which will correspond to marker's location
});

function LocationButton({ name, address, hours, phone, onClickHandle }: loactionPointerParams) {
    return (
        <IconButton
            onClick={(event: React.MouseEvent<HTMLElement>) =>
                onClickHandle(name, address, hours, phone)
            }
        >
            <LocationOnIcon sx={{ color: '#210e01ff' }} fontSize='large' />
        </IconButton>
    )
}

function LocationMarker({ name, address, hours, phone, position, onClickHandle }: locationMarkerParams) {
    return (
        <Marker
            position={position as (LatLngTuple)}
            icon={PositionIcon}
            eventHandlers={{
                click: () => {
                    onClickHandle(name, address, hours, phone);
                },
            }}
        />
    )
}

function UserLocationButton() {
    return (
        <IconButton size='large' disabled>
            <LocationOnIcon sx={{ color: '#ff6600ff' }} fontSize='large' />
        </IconButton>
    )
}

const reference : String[] = [
    'Festivals',
    'Game shops',
    'Tournaments',
    'Game bars',
];


export default function Map({
    onClickHandle, Selections
}: {
    onClickHandle: (
        nameParam: string,
        addressParam: string,
        hoursParam: string,
        phoneParam: string
    ) => void;
    Selections: boolean[];
}) {
    const mockInfo = [
        {
            name: "Fog",
            address: "20 avenue des Buttes de Coësmes",
            hours: "8h - 23h",
            phone: "non renseigné",
            position: [48.113328, -1.68333],
            type: "Festivals",
        },
        {
            name: "Ailleurs",
            address: "17 rue de pas par là",
            hours: "10h - 17h",
            phone: "02 02 02 02 02",
            position: [48.113328, -1.69333],
            type: "Game bars",
        },
        {
            name: "Une Boutique",
            address: "76 rue du manque d'inspiration",
            hours: "9h - 19h30",
            phone: "06 06 06 06 06",
            position: [48.113328, -1.70333],
            type: "Game shops",
        }
    ]

    return (
        <>
            <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
                integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
                crossOrigin="" />
            {/* <UserLocationButton />
            {mockInfo.map((info, index) => {
                return (<LocationButton
                    key={index}
                    name={info.name}
                    address={info.address}
                    hours={info.hours}
                    phone={info.phone}
                    onClickHandle={onClickHandle}
                />)
            })} */}

            <MapContainer
                center={[48.113328, -1.68333]}
                zoom={13}
                scrollWheelZoom={false}
                className='map'
                style={{ height: '300px' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker
                    position={[48.113328, -1.68333]}
                />
                {mockInfo.map((info, index) => Selections[reference.indexOf(info.type)] &&
                    <LocationMarker
                        name={info.name}
                        address={info.address}
                        hours={info.hours}
                        phone={info.phone}
                        position={info.position}
                        onClickHandle={onClickHandle}
                        key={index}
                    />
                )}
            </MapContainer>
        </>
    )
}