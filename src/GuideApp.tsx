import {SiteHeader} from './components/SiteHeader';
import {GuidePage} from './pages/Guide/GuidePage';

export default function GuideApp() {
  return (
    <div className="d-flex min-vh-100 flex-column bg-ctp-mantle text-ctp-text">
      <SiteHeader />
      <GuidePage />
    </div>
  );

  
}
