import Hero from '@/components/home/Hero';
import HowItWorks from '@/components/home/HowItWorks';
import Safety from '@/components/home/Safety';
import Costs from '@/components/home/Costs';
import FaqPreview from '@/components/home/FaqPreview';
import DownloadBand from '@/components/site/DownloadBand';

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Safety />
      <Costs />
      <FaqPreview />
      <DownloadBand />
    </>
  );
}
