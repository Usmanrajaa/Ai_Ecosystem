import { SEO } from '@components/common/SEO';
import Hero from '@components/home/Hero';
import Features from '@components/home/Features';
import CoursesPreview from '@components/home/CoursesPreview';
import Partners from '@components/home/Partners';
import CTASection from '@components/home/CTASection';

export default function Home() {
  return (
    <>
      <SEO
        title="Home"
        description="Learn end-to-end AI product development – from ideation to deployment and DevOps. Join a community of AI engineers and institutions."
        keywords="AI product development, MLOps, AI deployment, DevOps for AI, AI learning platform"
      />
      <Hero />
      <Features />
      <CoursesPreview />
      <Partners />
      <CTASection />
    </>
  );
}