import type { Metadata } from 'next';
import RootDocument from '@/components/RootDocument';
import { getSiteCopy } from '@/app/i18n';
import { baseMetadata } from '@/app/i18n/metadata';
import { BASE_PATH } from '@/app/site';

const copy = getSiteCopy().notFound;

export const metadata: Metadata = {
  ...baseMetadata,
  title: copy.metaTitle,
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <RootDocument>
      <main className="notfound">
        <img src={`${BASE_PATH}/assets/icon-144.png`} alt="" width={72} height={72} className="cta-icon" />
        <h1>{copy.heading}</h1>
        <p>{copy.body}</p>
        <a className="btn btn-primary" href={`${BASE_PATH}/`}>
          {copy.back}
        </a>
      </main>
    </RootDocument>
  );
}
