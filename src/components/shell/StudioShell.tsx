import { StudioProvider } from './StudioContext';
import Nav from './Nav';
import Footer from './Footer';
import InquiryDrawer from './InquiryDrawer';

export function StudioShell({ children }: { children: React.ReactNode }) {
  return (
    <StudioProvider>
      <div className="flex min-h-dvh flex-col bg-canvas text-forest">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <InquiryDrawer />
      </div>
    </StudioProvider>
  );
}
