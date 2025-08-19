'use client';

import * as React from 'react';
import RouterLink from 'next/link';
import { useSearchParams } from 'next/navigation';
import { type DictionaryType } from '@/get-dictionary';
import { Avatar, Hidden, Stack, useScrollTrigger } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import Cookies from 'js-cookie';

import { paths } from '@/paths';
import { usePopover } from '@/hooks/use-popover';
import { useAppSelector } from '@/hooks/use-store';

import { LangSwitcherPopover } from '../LangSwitcherPopover';
import { UserPopover } from './UserPopover';

interface Prop {
  window?: () => Window;
  children?: React.ReactElement<{ elevation?: number }>;
}

interface PublicNavProps {
  menu: DictionaryType['menu'];
  props: Prop;
}

function ElevationScroll(props: Prop) {
  const { children, window } = props;
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
    target: window ? window() : undefined,
  });

  return children
    ? React.cloneElement(children, {
        elevation: trigger ? 4 : 0,
      })
    : null;
}

function PublicNav() {
  const params = useSearchParams();
  const navigateFrom = params.get('navigateFrom');

  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const userPopover = usePopover<HTMLDivElement>();

  const preference = useAppSelector((state) => state.preference);

  const accessToken = Cookies.get('access_token');

  // const active = (href: string, matcher: MatcherType) =>
  //   isNavItemActive({ disabled: false, external: false, href, matcher, pathname });

  const productPopover = usePopover<HTMLButtonElement>();
  const langSwitcherPopoverRef = usePopover<HTMLButtonElement>();

  React.useEffect(() => {
    if (navigateFrom === 'home') {
      productPopover.handleOpen();
    }
  }, [navigateFrom, productPopover.handleOpen]);

  return (
    <Box mb="5.438rem">
      <ElevationScroll>
        <AppBar sx={{ bgcolor: 'background.paper', py: 1, borderBottom: '1px solid #224AD6' }}>
          <Container maxWidth="lg" disableGutters>
            <Toolbar disableGutters>
              <Stack direction="row" justifyContent="space-between" width="100%">
                {/* for mobile */}
                {/* <MobileNavbar menu={menu} /> */}
                {/* above this mobile menu */}

                <Box
                  component={RouterLink}
                  href={paths.pointIdentity.order}
                  sx={{
                    display: { xs: 'none', md: 'inline-flex' },
                    position: 'relative',
                  }}
                >
                  <img src="/assets/PointIdentity_black.svg" alt="point-identity-icon" width="auto" height="70px" />
                </Box>

                <Box
                  sx={{
                    flexGrow: 1,
                    display: { xs: 'none', md: 'flex' },
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    gap: '2rem',
                  }}
                >
                  <Hidden implementation="css" mdDown>
                    <Button
                      sx={{
                        color: 'primary.main',
                        fontSize: '1rem',
                        fontWeight: 600,
                        letterSpacing: '.1rem',
                      }}
                      ref={langSwitcherPopoverRef.anchorRef}
                      onClick={langSwitcherPopoverRef.handleOpen}
                    >
                      {preference.lang.toUpperCase()}
                    </Button>

                    <LangSwitcherPopover
                      anchorEl={langSwitcherPopoverRef.anchorRef.current}
                      onClose={langSwitcherPopoverRef.handleClose}
                      open={langSwitcherPopoverRef.open}
                      selectedLang={preference.lang}
                    />
                  </Hidden>

                  {isClient && accessToken ? (
                    <Avatar
                      onClick={userPopover.handleOpen}
                      ref={userPopover.anchorRef}
                      // src="/assets/avatar.svg"
                      sx={{ cursor: 'pointer' }}
                    />
                  ) : null}

                  <UserPopover
                    anchorEl={userPopover.anchorRef.current}
                    onClose={userPopover.handleClose}
                    open={userPopover.open}
                  />
                </Box>
              </Stack>
            </Toolbar>
          </Container>
        </AppBar>
      </ElevationScroll>
    </Box>
  );
}
export default PublicNav;
