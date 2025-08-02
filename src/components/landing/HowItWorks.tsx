'use client'

import { motion } from 'framer-motion'
import { 
  UserCircleIcon,
  SparklesIcon,
  CameraIcon,
  ChartBarIcon 
} from '@heroicons/react/24/outline'

const steps = [
  {
    icon: UserCircleIcon,
    title: 'Create Your Profile',
    description: 'Tell us about your health goals, dietary preferences, allergies, and lifestyle. Our AI learns what works best for you.',
    details: ['Health goals & preferences', 'Dietary restrictions', 'Activity level', 'Medical conditions']
  },
  {
    icon: SparklesIcon,
    title: 'Get AI-Generated Plans',
    description: 'Receive personalized meal plans and grocery lists tailored to your specific needs, budget, and taste preferences.',
    details: ['Personalized meal plans', 'Smart grocery lists', 'Recipe recommendations', 'Nutrition optimization']
  },
  {
    icon: CameraIcon,
    title: 'Scan & Analyze',
    description: 'Use your camera to scan nutrition labels and get instant health impact analysis with alternative suggestions.',
    details: ['Nutrition label scanning', 'Ingredient analysis', 'Health impact assessment', 'Better alternatives']
  },
  {
    icon: ChartBarIcon,
    title: 'Track & Improve',
    description: 'Monitor your progress, track nutrition goals, and get ongoing recommendations to optimize your health journey.',
    details: ['Progress tracking', 'Goal monitoring', 'Performance analytics', 'Continuous optimization']
  }
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 to-primary-50">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-secondary-100 text-secondary-700 text-sm font-medium mb-6"
          >
            <SparklesIcon className="w-4 h-4 mr-2" />
            How It Works
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-neutral-900 mb-6"
          >
            Your Journey to
            <span className="gradient-text"> Better Nutrition</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-neutral-600 leading-relaxed"
          >
            Get started in minutes and transform your nutrition with our simple, 
            AI-powered process designed for lasting results.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="space-y-16 lg:space-y-24">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16`}
            >
              {/* Content */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm font-semibold text-primary-600 bg-primary-100 px-3 py-1 rounded-full">
                      Step {index + 1}
                    </span>
                  </div>
                </div>
                
                <h3 className="text-2xl lg:text-3xl font-heading font-bold text-neutral-900">
                  {step.title}
                </h3>
                
                <p className="text-lg text-neutral-600 leading-relaxed">
                  {step.description}
                </p>
                
                <ul className="space-y-2">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                      <span className="text-neutral-700">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual */}
              <div className="flex-1 relative">
                <div className="bg-white rounded-2xl shadow-xl border border-neutral-200 p-8 lg:p-12">
                  <div className={`bg-gradient-to-br ${
                    index === 0 ? 'from-primary-500 to-primary-600' :
                    index === 1 ? 'from-secondary-500 to-secondary-600' :
                    index === 2 ? 'from-accent-500 to-accent-600' :
                    'from-primary-600 to-secondary-500'
                  } rounded-xl h-48 lg:h-64 flex items-center justify-center`}>
                    <div className="text-center text-white">
                      <step.icon className="w-16 h-16 mx-auto mb-4 opacity-80" />
                      <h4 className="text-lg font-semibold">
                        {step.title}
                      </h4>
                    </div>
                  </div>
                </div>
                
                {/* Step connector */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -bottom-12 left-1/2 transform -translate-x-1/2">
                    <div className="w-px h-12 bg-gradient-to-b from-primary-300 to-secondary-300"></div>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-primary-400 rounded-full"></div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
} 