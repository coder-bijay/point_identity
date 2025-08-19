'use client';

import * as React from 'react';
import RouterLink from 'next/link';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { type DictionaryType } from '@/get-dictionary';
import { Accordion, AccordionDetails, AccordionSummary, Hidden, Stack } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import { CaretDown, List } from '@phosphor-icons/react/dist/ssr';

import { type MatcherType } from '@/types/nav';
import { paths } from '@/paths';
import { isNavItemActive } from '@/lib/utils/is-nav-item-active';
import { usePopover } from '@/hooks/use-popover';
import { useAppSelector } from '@/hooks/use-store';

import { LangSwitcherPopover } from '../LangSwitcherPopover';
import { publicNavItems } from './config';

interface MobileNavProps {
  menu: DictionaryType['menu'];
}

const MobileNavbar: React.FC<MobileNavProps> = ({ menu }) => {
  const mobilePopoverRef = usePopover<HTMLButtonElement>();
  const preference = useAppSelector((state) => state.preference);
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);

  const router = useRouter();
  const pathname = usePathname();

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleNavClick = (link: string) => {
    router.push(link);
  };

  const handleSubMenuClick = (link: string) => {
    handleCloseNavMenu();
    router.push(link);
  };

  const active = (href: string, matcher: MatcherType) =>
    isNavItemActive({ disabled: false, external: false, href, matcher, pathname });

  const productSubMenuList = (title: string) => (
    <Accordion
      sx={{
        boxShadow: 'none',
        width: '100%',
        '&:before': {
          display: 'none',
        },
      }}
      disableGutters
    >
      <AccordionSummary
        sx={{
          px: 0,
          '& .MuiAccordionSummary-expandIconWrapper': {
            ml: 'auto',
          },
        }}
        expandIcon={<CaretDown weight="fill" />}
      >
        <Typography width="100%">{title}</Typography>
      </AccordionSummary>
      <AccordionDetails sx={{ py: 0 }}>
        <Typography
          {...(pathname.includes(paths.ifenderWeb.product.ids) && { fontWeight: 600 })}
          onClick={() => {
            handleSubMenuClick(paths.ifenderWeb.product.ids);
          }}
          component="li"
          mb={2}
        >
          {menu.products_id_suite}
        </Typography>
        <Typography
          {...(pathname.includes(paths.ifenderWeb.product.ads) && { fontWeight: 600 })}
          onClick={() => {
            handleSubMenuClick(paths.ifenderWeb.product.ads);
          }}
          component="li"
        >
          {menu.products_ad_suite}
        </Typography>
      </AccordionDetails>
    </Accordion>
  );

  return (
    <Stack direction="row" sx={{ display: { xs: 'flex', md: 'none', alignItems: 'center' } }} width="100%">
      <IconButton
        size="large"
        aria-label="account of current user"
        aria-controls="menu-appbar"
        aria-haspopup="true"
        onClick={handleOpenNavMenu}
        color="inherit"
        sx={{ flexGrow: 1 }}
      >
        <List fontSize="var(--icon-fontSize-xl)" />
      </IconButton>

      <Menu
        id="menu-appbar"
        anchorEl={anchorElNav}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        keepMounted
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        open={anchorElNav?.getAttribute('aria-controls') === 'menu-appbar'}
        onClose={handleCloseNavMenu}
        sx={{
          display: { xs: 'block', md: 'none' },
        }}
      >
        {publicNavItems(menu).map((page) => (
          <MenuItem
            key={page.key}
            onClick={() => {
              if (!page.items) {
                handleNavClick(page.href);
                handleCloseNavMenu();
              }
            }}
          >
            {page.items ? (
              productSubMenuList(page.title)
            ) : (
              <Typography {...(active(page.href, page.matcher) && { fontWeight: 600 })} width="100%">
                {page.title}
              </Typography>
            )}
          </MenuItem>
        ))}
        <Stack direction="row">
          {/* <MenuItem sx={{ pr: 1 }} onClick={handleCloseNavMenu}>
                      <Link href={paths.ifenderWeb.pricing}>
                        <Button variant="contained" color="primary" sx={{ width: 130 }}>
                          Free trial
                        </Button>
                      </Link>
                    </MenuItem> */}
          <MenuItem sx={{ pr: 1 }} onClick={handleCloseNavMenu}>
            <Link href={paths.ifenderWeb.demo}>
              <Button variant="contained" color="primary" sx={{ width: 130 }}>
                Request a demo
              </Button>
            </Link>
          </MenuItem>
          <MenuItem sx={{ pl: 1 }} onClick={handleCloseNavMenu}>
            <Link href={paths.ifenderWeb.expert}>
              <Button variant="outlined" color="primary" sx={{ width: 150 }}>
                Talk to an Expert
              </Button>
            </Link>
          </MenuItem>
        </Stack>
      </Menu>

      <Box
        component={RouterLink}
        href={paths.ifenderWeb.home}
        sx={{
          flexGrow: 1,
        }}
      >
        <img src="/assets/iFender_logo_bw.png" alt="ifender-icon" width="auto" height="70px" />
      </Box>

      <Hidden implementation="css" mdUp>
        <Button
          sx={{
            color: 'common.white',
            fontSize: '1rem',
            fontWeight: 600,
            letterSpacing: '.1rem',
            flexGrow: 1,
          }}
          ref={mobilePopoverRef.anchorRef}
          onClick={mobilePopoverRef.handleOpen}
        >
          {preference.lang.toUpperCase()}
        </Button>

        <LangSwitcherPopover
          anchorEl={mobilePopoverRef.anchorRef.current}
          onClose={mobilePopoverRef.handleClose}
          open={mobilePopoverRef.open}
          selectedLang={preference.lang}
        />
      </Hidden>
    </Stack>
  );
};

export default MobileNavbar;
