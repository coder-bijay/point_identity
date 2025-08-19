import { redirect } from 'next/navigation';

import { paths } from '@/paths';

export default async function Page() {
  redirect(paths.pointIdentity.order);
}
