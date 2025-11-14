import LocationOnIcon from '@mui/icons-material/LocationOn';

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
            <LocationOnIcon fontSize='large'/>
            <LocationOnIcon/>
            <LocationOnIcon sx={{ color: "#ff8d1aff" }} fontSize='large'/>
            {/* Insérer carte intéractive, et balises */}
            {/* Les balises seront définies par une liste codée en dur */}
        </>
    )
}