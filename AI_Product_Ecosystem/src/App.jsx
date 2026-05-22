import { Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Navbar from '@components/common/Navbar';
import Footer from '@components/common/Footer';

const Home = lazy(() => import('@pages/Home'));
const Courses = lazy(() => import('@pages/Courses'));
const CourseDetail = lazy(() => import('@pages/CourseDetail'));
const Resources = lazy(() => import('@pages/Resources'));
const ResourceDetail = lazy(() => import('@pages/ResourceDetail'));
const Community = lazy(() => import('@pages/Community'));
const About = lazy(() => import('@pages/About'));
const Contact = lazy(() => import('@pages/Contact'));
const Pricing = lazy(() => import('@pages/Pricing'));
const International = lazy(() => import('@pages/International'));
const Office = lazy(() => import('@pages/Office'));
const NotFound = lazy(() => import('@pages/NotFound'));

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20"> {/* pt-20 prevents content from hiding under fixed navbar */}
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/resources/:slug" element={<ResourceDetail />} />
            <Route path="/community" element={<Community />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/international" element={<International />} />
            <Route path="/office" element={<Office />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;