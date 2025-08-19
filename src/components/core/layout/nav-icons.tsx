import { Buildings, CaretRight } from '@phosphor-icons/react';
import type { Icon } from '@phosphor-icons/react/dist/lib/types';
import {
  BookOpenText,
  CurrencyCircleDollar,
  Database,
  Faders,
  FolderSimpleUser,
  House,
  Info,
} from '@phosphor-icons/react/dist/ssr';
import { ChartPie as ChartPieIcon } from '@phosphor-icons/react/dist/ssr/ChartPie';
import { GearSix as GearSixIcon } from '@phosphor-icons/react/dist/ssr/GearSix';
import { PlugsConnected as PlugsConnectedIcon } from '@phosphor-icons/react/dist/ssr/PlugsConnected';
import { User as UserIcon } from '@phosphor-icons/react/dist/ssr/User';
import { Users, Users as UsersIcon } from '@phosphor-icons/react/dist/ssr/Users';
import { XSquare } from '@phosphor-icons/react/dist/ssr/XSquare';

export const navIcons = {
  'chart-pie': ChartPieIcon,
  'gear-six': GearSixIcon,
  'plugs-connected': PlugsConnectedIcon,
  database: Database,
  'x-square': XSquare,
  'folder-simple-user': FolderSimpleUser,
  'currency-circle-dollar': CurrencyCircleDollar,
  house: House,
  faders: Faders,
  organization: Buildings,
  team: Users,
  info: Info,
  'book-open-text': BookOpenText,
  'caret-right': CaretRight,
  user: UserIcon,
  users: UsersIcon,
} as Record<string, Icon>;
