'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  SparklesIcon, 
  CameraIcon, 
  ChartBarIcon,
  CheckBadgeIcon 
} from '@heroicons/react/24/outline'

const heroFeatures = [
  {
    icon: SparklesIcon,
    text: 'AI-Powered Meal Planning'
  },
  {
    icon: CameraIcon,
    text: 'Smart Label Scanner'
  },
  {
    icon: ChartBarIcon,
    text: 'Nutrition Tracking'
  },
  {
    icon: CheckBadgeIcon,
    text: 'Personalized Recommendations'
  }
]

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20 lg:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary-400/20 to-secondary-400/20 rounded-full blur-3xl"></div>

      <div className="section-container relative">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-8"
          >
            <SparklesIcon className="w-4 h-4 mr-2" />
            AI-Powered Nutrition Coach
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-neutral-900 mb-6 leading-tight"
          >
            Your{' '}
            <span className="gradient-text">
              Personalized
            </span>
            <br />
            Nutrition Journey Starts Here
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-neutral-600 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Transform your health with AI-powered meal planning, smart grocery integration, 
            and nutrition analysis. Get personalized recommendations that fit your lifestyle and goals.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link
              href="/onboarding"
              className="btn-primary text-lg px-8 py-4 w-full sm:w-auto"
            >
              Start Your Journey
            </Link>
            <Link
              href="#demo"
              className="btn-outline text-lg px-8 py-4 w-full sm:w-auto"
            >
              Watch Demo
            </Link>
          </motion.div>

          {/* Hero Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          >
            {heroFeatures.map((feature, index) => (
              <motion.div
                key={feature.text}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-neutral-200 flex items-center justify-center mb-3">
                  <feature.icon className="w-6 h-6 text-primary-600" />
                </div>
                <span className="text-sm font-medium text-neutral-700">
                  {feature.text}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Hero Image/Demo Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 relative"
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-neutral-200 p-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl h-64 sm:h-80 lg:h-96 flex items-center justify-center">
              <div className="text-center text-white">
                <CameraIcon className="w-16 h-16 mx-auto mb-4 opacity-80" />
                <h3 className="text-xl font-semibold mb-2">App Preview</h3>
                <p className="text-primary-100">
                  Scan, analyze, and optimize your nutrition
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 