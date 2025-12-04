import * as React from 'react';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import Checkbox from '@mui/material/Checkbox';
import ListItemIcon from '@mui/material/ListItemIcon';
import Box from '@mui/material/Box';
import SvgIcon, { SvgIconProps } from '@mui/material/SvgIcon';
import { FileX } from 'lucide-react';

function HomeIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </SvgIcon>
  );
}

type MapDropDownProps = {
  Options: string[];
  Selections: boolean[];
  onSelectionChange: (index: number) => void;
};

const option_trad = {
    'Festivals': 'Festivals',
    'Game shops': 'Boutiques de jeux',
    'Tournaments': 'Tournois',
    'Game bars': 'Bars à jeux',
};

export default function MapDropDown({ Options, Selections, onSelectionChange }: MapDropDownProps) {
  
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClickListItem = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className='filters-for-map'>
      <List
        component="nav"
        aria-label="Device settings"
        sx={{ 
          bgcolor: '#fbf6eeff',
          marginRight: 4,
        }}
      >
        <ListItemButton
          id="lock-button"
          aria-haspopup="listbox"
          aria-controls="lock-menu"
          aria-label="Selection Filter"
          aria-expanded={open ? 'true' : undefined}
          onClick={handleClickListItem}
        >
          <ListItemText
            primary="Filtre à lieux"
            secondary="Sélectionnez quels lieux afficher sur la carte"
            sx={{
              textAlign: 'center'
            }}
          />
        </ListItemButton>
      </List>
      <Menu
        id="lock-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': 'lock-button',
            role: 'listbox',
          },
        }}
      >
        {Options.map((option, index) => (
          <MenuItem
            key={option}
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              background: '#fbf6eeff',
              textAlign: 'center',
            }}
          >
            <HomeIcon sx={{ margin: 2 }} />
            {option_trad[option as keyof typeof option_trad]}
            <Checkbox
              checked={Selections[index]}
              onClick={() => onSelectionChange(index)}
            />
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}