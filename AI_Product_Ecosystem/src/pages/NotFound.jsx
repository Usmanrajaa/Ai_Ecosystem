import { Link } from 'react-router-dom';
import { SEO } from '@components/common/SEO';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you are looking for does not exist." />
      <div className="min-h-screen flex items-center justify-center container-custom">
        <div className="text-center">
          <h1 className="text-9xl font-bold gradient-text">404</h1>
          <p className="text-2xl mt-4">We couldn't find that page.</p>
          <Link to="/" className="mt-8 inline-block bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 px-6 rounded-lg transition">
            Back to Home
          </Link>
        </div>
      </div>
    </>
  );
}