import * as React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { StatusEnum } from '@/enum/status.enum';
import { type Locale } from '@/i18n-config';
import { type CommonSuccessResponse } from '@/interfaces/api-response.interface';
import { Box } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Popover from '@mui/material/Popover';
import Cookies from 'js-cookie';
import _ from 'lodash';

import { publicAxiosInstance } from '@/lib/axios';
import { logger } from '@/lib/default-logger';
import { setPreference } from '@/lib/stores/features/preference/preference.slice';
import { extractLanguageFromPath } from '@/lib/utils/extract-language';
import { getPathWithoutLocal } from '@/lib/utils/get-path';
import { useAppDispatch } from '@/hooks/use-store';

export interface LangSwitcherPopoverProps {
  anchorEl: Element | null;
  onClose: () => void;
  open: boolean;
  selectedLang: string; // To show the selected language code
}

const languages: { code: Locale; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' },
  { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Português' },
  { code: 'es', name: 'Español' },
  { code: 'ja', name: '日本語' },
  { code: 'kr', name: '한국어' },
  { code: 'zh', name: '中文' },
];

export function LangSwitcherPopover({
  anchorEl,
  onClose,
  open,
  selectedLang,
}: LangSwitcherPopoverProps): React.JSX.Element {
  const dispatch = useAppDispatch();

  const router = useRouter();
  const pathname = usePathname();
  const pathWithoutLocale = getPathWithoutLocal(pathname);

  const currentLocale = extractLanguageFromPath(pathname) as Locale;

  React.useEffect(() => {
    Cookies.set('lang', currentLocale);
    dispatch(setPreference(currentLocale));
  }, [dispatch, currentLocale]);

  const handleLanguageChange = async (locale: Locale) => {
    try {
      const { data } = await publicAxiosInstance.post<CommonSuccessResponse>('/api/auth/user/preference', {
        lang: locale,
      });

      if (data.status === StatusEnum.SUCCESS) {
        dispatch(setPreference(locale));
        onClose();

        router.push(`/${locale}/${pathWithoutLocale}`);
      }

      router.refresh();
    } catch (err) {
      logger.error('Error while setting language preference', err);
    }
  };

  return (
    <Popover
      anchorEl={anchorEl}
      anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
      onClose={onClose}
      open={open}
      slotProps={{ paper: { sx: { width: '150px', mt: 1 } } }}
    >
      <Box sx={{ p: '8px' }}>
        <MenuList
          disablePadding
          sx={{
            '& .MuiMenuItem-root': { borderRadius: 1 },
            '& .Mui-selected,& .Mui-selected:hover': {
              fontWeight: 600,
              bgcolor: 'background.default',
              color: 'text.primary',
            },
          }}
        >
          {languages.map((lang) => (
            <MenuItem
              key={lang.code}
              selected={selectedLang.toLowerCase() === lang.code.toLowerCase()}
              onClick={() => handleLanguageChange(lang.code)}
            >
              {lang.name}
            </MenuItem>
          ))}
        </MenuList>
      </Box>
    </Popover>
  );
}
