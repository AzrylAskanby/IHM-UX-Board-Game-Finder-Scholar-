import * as React from 'react';
import Paper from "@mui/material/Paper";
import MapDropDown from "./MapDropDown";
import { Box } from '@mui/material';
import Map from './MapComponent';

type selections = {
    f: boolean,
    s: boolean,
    t: boolean,
    b: boolean,
}

export default function MapSection({ f, s, t, b }: selections) {

    const Options = [
        'Festivals',
        'Game shops',
        'Tournaments',
        'Game bars',
    ];

    const [Selected, setSelected] = React.useState<boolean[]>([f, s, t, b]);

    const handleChange = (index: number) => {
        const newSelected = [...Selected];
        newSelected[index] = !newSelected[index];
        setSelected(newSelected);
        console.log(Selected);
    };

    const [selected_location, setSelectedLocation] = React.useState({
        name: 'Placeholder',
        address: '99 Placeholder street',
        hours: '10:00 AM - 8:00 PM',
        phone: '02 76 29 83 23'
    });

    const setLocation = (nameParam: string, addressParam: string, hoursParam: string, phoneParam: string) => {
        setSelectedLocation({
            name: nameParam,
            address: addressParam,
            hours: hoursParam,
            phone: phoneParam
        });
    }

    console.log(Selected);

    return (
        <Box
            sx={{
                width: '100vw',
                margin: 0,
                padding: 0,
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                }}
            >
                <h1 className="text-4xl font-bold mb-6">Where to play in Rennes ?</h1>
            </Box>
            <Box
                sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                }}
            >
                <p>Click on one of the location markers on the map below for more information</p>
            </Box>
            <Box
                sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "flex-end",
                    paddingBottom: 6,
                }}
            >
                <MapDropDown
                    Options={Options}
                    Selections={Selected}
                    onSelectionChange={handleChange}
                />
            </Box>
            <Map 
                onClickHandle={setLocation}
                Selections={Selected}    
            />
            <div>
                <Paper
                    elevation={2}
                    sx={{
                        padding: 2,
                        marginTop: 4,
                        backgroundColor: '#fbf6eeff',
                        width: '100%',
                        textAlign: 'center',
                    }}
                >
                    <p className="font-semibold" content='center'>{selected_location.name}</p>
                    <p className="mt-2">Address: {selected_location.address}</p>
                    <p className="mt-2">Opening Hours: {selected_location.hours}</p>
                    <p className="mt-2">Contact: {selected_location.phone}</p>
                </Paper>
            </div>
        </Box>
    )
}