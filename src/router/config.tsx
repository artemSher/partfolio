
import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';

const HomePage = lazy(() => import('../pages/home/page'));
const PortfolioPage = lazy(() => import('../pages/portfolio/page'));
const CVPage = lazy(() => import('../pages/cv/page'));
const ContactsPage = lazy(() => import('../pages/contacts/page'));
const NotFoundPage = lazy(() => import('../pages/NotFound'));

// Case Studies
const MBCaseStudy = lazy(() => import('../pages/case-study/mb/page'));
const TDACaseStudy = lazy(() => import('../pages/case-study/tda/page'));
const ToolsCaseStudy = lazy(() => import('../pages/case-study/tools/page'));
const TCardCaseStudy = lazy(() => import('../pages/case-study/tcard/page'));
const FIOCaseStudy = lazy(() => import('../pages/case-study/fio/page'));
const TinkoffCaseStudy = lazy(() => import('../pages/case-study/tinkoff/page'));
const ChapterFourCaseStudy = lazy(() => import('../pages/case-study/chapter-four/page'));
const IPBrandingCaseStudy = lazy(() => import('../pages/case-study/ip-branding/page'));
const ChampionikaCaseStudy = lazy(() => import('../pages/case-study/championika/page'));
const TKPCaseStudy = lazy(() => import('../pages/case-study/tkp/page'));
const KorolevPortfolioCaseStudy = lazy(() => import('../pages/case-study/korolev-portfolio/page'));
const DuqaCaseStudy = lazy(() => import('../pages/case-study/duqa/page'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />
  },
  {
    path: '/portfolio',
    element: <PortfolioPage />
  },
  {
    path: '/cv',
    element: <CVPage />
  },
  {
    path: '/contacts',
    element: <ContactsPage />
  },
  {
    path: '/case-study/mb',
    element: <MBCaseStudy />
  },
  {
    path: '/case-study/tda',
    element: <TDACaseStudy />
  },
  {
    path: '/case-study/tools',
    element: <ToolsCaseStudy />
  },
  {
    path: '/case-study/tcard',
    element: <TCardCaseStudy />
  },
  {
    path: '/case-study/fio',
    element: <FIOCaseStudy />
  },
  {
    path: '/case-study/tinkoff',
    element: <TinkoffCaseStudy />
  },
  {
    path: '/case-study/chapter-four',
    element: <ChapterFourCaseStudy />
  },
  {
    path: '/case-study/ip-branding',
    element: <IPBrandingCaseStudy />
  },
  {
    path: '/case-study/championika',
    element: <ChampionikaCaseStudy />
  },
  {
    path: '/case-study/tkp',
    element: <TKPCaseStudy />
  },
  {
    path: '/case-study/korolev-portfolio',
    element: <KorolevPortfolioCaseStudy />
  },
  {
    path: '/case-study/duqa',
    element: <DuqaCaseStudy />
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
];

export default routes;
