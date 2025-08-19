'use client';

import * as React from 'react';
import { type DictionaryType } from '@/get-dictionary';
import { Box } from '@mui/material';

import FooterBar from './FooterBar';

interface FooterProps {
  menu?: DictionaryType['menu'];
  general: Record<string, string>;
}

const Footer: React.FC<FooterProps> = ({ general }) => {
  // const menu = [
  //   {
  //     title: localizedMenu.product,
  //     link: '#',
  //     items: [
  //       { title: localizedMenu.products_id_suite, link: paths.ifenderWeb.product.ids },
  //       { title: localizedMenu.products_ad_suite, link: paths.ifenderWeb.product.ads },
  //     ],
  //   },
  //   { title: localizedMenu.pricing, link: paths.ifenderWeb.pricing },
  //   { title: localizedMenu.partners, link: paths.ifenderWeb.partners },
  //   { title: localizedMenu.talk_to_expert, link: paths.ifenderWeb.contact },
  //   { title: localizedMenu.login, link: paths.auth.signIn },
  // ];

  return (
    <Box bgcolor="background.paper" sx={{ p: 2 }}>
      {/* <Container maxWidth="lg" sx={{ p: 4 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Logo />
          </Grid>
          <Grid item xs={12} md={4}>
            <MenuItems menu={menu} />
          </Grid>
          <Grid item xs={12} md={4}>
            <SocialIcons />
          </Grid>
        </Grid>
      </Container> */}
      <FooterBar general={general} />
    </Box>
  );
};

export default Footer;
