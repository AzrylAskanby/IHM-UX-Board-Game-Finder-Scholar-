import * as React from 'react';
import Paper from "@mui/material/Paper";
import MapDropDown from "./MapDropDown";
import { Box } from '@mui/material';
import Map from './MapComponent';

export default function MapSection() {
    const Options = [
        'Festivals',
        'Game shops',
        'District houses',
        'Game bars',
    ];

    const [Selections, setSelections] = React.useState<boolean[]>([
        true,
        true,
        true,
        true,
    ]);

    const handleChange = (index: number) => {
        const newSelections = [...Selections];
        newSelections[index] = !newSelections[index];
        setSelections(newSelections);
        console.log(Selections);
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

    return (
        <Box
            sx={{
                width: '100vw',
                margin: 0,
                padding: 0,
            }}
        >
            <h1 className="text-4xl font-bold mb-6">Map Component</h1>
            <Box
                sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "flex-end",
                }}
            >
                <MapDropDown
                    Options={Options}
                    Selections={Selections}
                    onSelectionChange={handleChange}
                />
            </Box>
            <>
                Map display + Markers for board game stores
                <Map onClickHandle={setLocation} />
            </>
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
                    <p className="font-semibold" content='center'>Store: {selected_location.name}</p>
                    <p className="mt-2">Address: {selected_location.address}</p>
                    <p className="mt-2">Opening Hours: {selected_location.hours}</p>
                    <p className="mt-2">Contact: {selected_location.phone}</p>
                </Paper>
            </div>
        </Box>
        //Remember to make it responsive to screen sizes !!
    )
}