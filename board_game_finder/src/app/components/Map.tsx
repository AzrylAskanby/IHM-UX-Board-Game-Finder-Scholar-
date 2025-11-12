import * as React from 'react';
import Paper from "@mui/material/Paper";
import MapDropDown from "./MapDropDown";
import { CenterFocusStrong } from '@mui/icons-material';
import { Box } from '@mui/material';

export default function Map() {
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
    return (
        <Box
            sx={{
                width: '100vw',
                margin: 0,
                padding: 0,
                justifyContent: "center"
            }}
        >
            <h1 className="text-4xl font-bold mb-4">Map Component</h1>
            <>
                <MapDropDown
                    Options={Options}
                    Selections={Selections}
                    onSelectionChange={handleChange}
                />
            </>
            <>
                Map display
                Markers for board game stores
            </>
            <div>
                <Paper
                    elevation={2}
                    sx={{
                        padding: 2,
                        marginTop: 4,
                        backgroundColor: '#dc9925ff',
                        width: '100%',
                        display: 'flex',
                        textAlign: 'center',
                    }}
                >
                    <p className="font-semibold">Store Name</p>
                    <p className="mt-2">Address: 123 Board Game St, City, Country</p>
                    <p className="mt-2">Opening Hours: 10:00 AM - 8:00 PM</p>
                    <p className="mt-2">Contact: (123) 456-7890</p>
                </Paper>
            </div>
        </Box>
        //Remember to make it responsive to screen sizes !!
    )
}