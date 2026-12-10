import type { FaqItem } from '../i18n/types';
import type { ReleaseAssets } from './releases';

export function buildFaqPageSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildSoftwareApplicationSchema(
  release: ReleaseAssets,
  locale: 'en' | 'zh',
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Yworld',
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'macOS, Windows',
    description:
      locale === 'zh'
        ? '本地优先桌面应用，阅读和编辑 Markdown、DOCX、PDF。'
        : 'Local-first desktop app to read and edit Markdown, DOCX and PDF files.',
    softwareVersion: release.version,
    downloadUrl: release.macArmDmg ?? release.releasesPage,
    license: 'https://www.gnu.org/licenses/agpl-3.0.html',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    inLanguage: ['en', 'zh'],
  };
}