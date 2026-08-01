import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Outlet, Route, Routes } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsOfService from '@/pages/TermsOfService';
import ContactPage from '@/pages/ContactPage';

const FooterLayout = () => (
  <>
    <Outlet />
    <Footer isDark={true} />
  </>
);

describe('Footer navigation', () => {
  it('navigates to privacy, terms, and contact pages', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter
        initialEntries={['/privacy-policy']}
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Routes>
          <Route element={<FooterLayout />}>
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    const privacyLink = screen.getByRole('link', { name: /privacy policy/i });
    expect(privacyLink).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /terms/i }));
    expect(await screen.findByRole('heading', { name: /terms of service/i })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /contact/i }));
    expect(await screen.findByRole('heading', { name: /contact us/i })).toBeInTheDocument();
  });
});
