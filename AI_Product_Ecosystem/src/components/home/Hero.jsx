import { Link } from 'react-router-dom';
import { FiPlay, FiArrowRight } from 'react-icons/fi';
import Typewriter from 'typewriter-effect';
import NetworkVisualization from './NetworkVisualization';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 bg-gradient-to-br from-white via-amber-50 to-yellow-100">
      {/* 3D Network Visualization as full background (opacity reduced) */}
      <div className="absolute inset-0 w-full h-full opacity-40 pointer-events-none">
        <NetworkVisualization />
      </div>

      {/* Decorative blurred warm circles */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-amber-300/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300/20 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left content – 75% width */}
          <div className="w-full lg:w-3/4 text-center lg:text-left">
            {/* Enrollment badge */}
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
              </span>
              <span className="text-amber-600 text-sm font-medium">
                Now enrolling – Global cohort
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-gray-900">
              Master{' '}
              <span className="bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-500 bg-clip-text text-transparent">
                <Typewriter
                  options={{
                    strings: ['AI Products', 'Agentic AI', 'MLOps', 'AI Agents'],
                    autoStart: true,
                    loop: true,
                    delay: 50,
                    deleteSpeed: 30,
                  }}
                />
              </span>
              <br />
              End to End
            </h1>

            <p className="text-lg md:text-xl text-gray-700 mt-6 max-w-2xl mx-auto lg:mx-0">
              Learn to build, deploy, and scale production‑ready AI systems.
              Join 5,000+ engineers from 30+ countries learning from industry experts.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-8">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg shadow-amber-500/20"
              >
                Explore Courses
                <FiArrowRight className="text-lg" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-amber-50/80 border border-amber-300 hover:border-amber-500 text-amber-900 font-semibold py-3 px-6 rounded-lg transition-all duration-200 backdrop-blur-sm"
              >
                <FiPlay className="text-amber-500" />
                Watch Intro
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start mt-10 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span className="text-amber-600 font-bold">5K+</span> Active learners
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-600 font-bold">30+</span> Countries
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-600 font-bold">100%</span> Project‑based
              </div>
            </div>
          </div>

          {/* Right visual – 25% width, static warm illustration */}
          <div className="w-full lg:w-1/4">
            <div className="relative group h-64 lg:h-80">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-300 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500" />
              <div className="relative bg-white/60 border border-amber-200 rounded-2xl overflow-hidden backdrop-blur-sm h-full flex flex-col items-center justify-center p-4 text-center">
                {/* Simple static illustration – safe, no 3D performance hit */}
                <div className="text-6xl mb-3">🤖✨</div>
                <p className="text-amber-800 font-semibold text-sm">Agentic AI Focus</p>
                <p className="text-gray-500 text-xs mt-2">Live projects • 1:1 mentorship</p>
                <div className="mt-4 w-full h-1 bg-gradient-to-r from-amber-200 to-amber-400 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}