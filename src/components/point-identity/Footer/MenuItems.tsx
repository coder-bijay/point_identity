import * as React from 'react';
import Link from 'next/link';
import { Box, Typography } from '@mui/material';

interface MenuItemsProps {
  menu: {
    title: string;
    link: string;
    items?: { title: string; link: string }[];
  }[];
}

const MenuItems: React.FC<MenuItemsProps> = ({ menu }) => {
  return (
    <Box>
      {menu.map((menuItem, index) => (
        <Box key={index} mb={2}>
          <Link
            href={menuItem.link}
            style={{
              textDecoration: 'none',
              color: '#ffffff',
            }}
          >
            <Typography variant="h6">{menuItem.title}</Typography>
          </Link>
          {menuItem.items ? (
            <Box ml={2} my={1}>
              {menuItem.items.map((subItem, subIndex) => (
                <Link
                  key={subIndex}
                  href={subItem.link}
                  style={{
                    textDecoration: 'none',
                    color: '#ffffff',
                  }}
                >
                  <Typography variant="subtitle1">{subItem.title}</Typography>
                </Link>
              ))}
            </Box>
          ) : null}
        </Box>
      ))}
    </Box>
  );
};

export default MenuItems;
