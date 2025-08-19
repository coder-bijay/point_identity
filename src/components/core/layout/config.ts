import { type DictionaryType } from '@/get-dictionary';

import type { NavItemConfig } from '@/types/nav';

export const publicNavItems = (menu: DictionaryType['menu']) =>
  [
    {
      key: 'product',
      title: menu.product,
      href: '/product',
      matcher: { type: 'includes', href: '/product' },
      items: [
        {
          key: 'ids',
          title: menu.products_id_suite,
        },
        {
          key: 'ads',
          title: menu.products_ad_suite,
        },
      ],
    },
  ] satisfies NavItemConfig[];
