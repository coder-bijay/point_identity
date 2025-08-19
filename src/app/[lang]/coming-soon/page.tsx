import React from 'react';
import { getDictionary } from '@/get-dictionary';
import { type LanguageParams } from '@/interfaces/language-params.interface';

import ComingSoon from '@/components/core/ComingSoon';

async function Page({ params }: { params: LanguageParams['params'] }) {
  const { comingSoon } = await getDictionary(params.lang);

  return <ComingSoon description={comingSoon.text} title={comingSoon.title} />;
}

export default Page;
