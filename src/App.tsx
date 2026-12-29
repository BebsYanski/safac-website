import { Route, Routes } from 'react-router-dom'

import { ErrorBoundary } from './components/layout/ErrorBoundary'
import { ScrollManager } from './components/layout/ScrollManager'
import { SiteLayout } from './components/layout/SiteLayout'
import { AboutPage } from './pages/AboutPage'
import { ConstitutionPage } from './pages/ConstitutionPage'
import { ContactPage } from './pages/ContactPage'
import { EventsPage } from './pages/EventsPage'
import { HomePage } from './pages/HomePage'
import { InvitePage } from './pages/InvitePage'
import { MembershipPage } from './pages/MembershipPage'
import { MinistryPage } from './pages/MinistryPage'
import { MusicPage } from './pages/MusicPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PrivacyPage } from './pages/PrivacyPage'

export function App() {
  return (
    <ErrorBoundary>
      <ScrollManager />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="ministry" element={<MinistryPage />} />
          <Route path="membership" element={<MembershipPage />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="music" element={<MusicPage />} />
          <Route path="invite" element={<InvitePage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="constitution" element={<ConstitutionPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  )
}
