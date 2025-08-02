'use client'

import { motion } from 'framer-motion'
import { 
  SparklesIcon,
  CameraIcon,
  ShoppingCartIcon,
  ChatBubbleLeftRightIcon,
  ChartBarIcon,
  HeartIcon,
  ClockIcon,
  UserGroupIcon 
} from '@heroicons/react/24/outline'

const features = [
  {
    icon: SparklesIcon,
    title: 'AI Meal Planning',
    description: 'Generate personalized meal plans based on your health goals, dietary preferences, and lifestyle using advanced AI algorithms.',
    color: 'from-primary-500 to-primary-600'
  },
  {
    icon: CameraIcon,
    title: 'Smart Label Scanner',
    description: 'Scan nutrition labels with your camera to instantly analyze ingredients and get health impact assessments.',
    color: 'from-secondary-500 to-secondary-600'
  },
  {
    icon: ShoppingCartIcon,
    title: 'Smart Grocery Integration',
    description: 'Automatically generate grocery lists from your meal plans with smart integration to popular grocery stores.',
    color: 'from-accent-500 to-accent-600'
  },
  {
    icon: ChatBubbleLeftRightIcon,
    title: 'Nutrition Q&A Chat',
    description: 'Ask questions about nutrition, ingredients, and health impacts. Get instant, personalized answers from our AI coach.',
    color: 'from-primary-600 to-secondary-500'
  },
  {
    icon: ChartBarIcon,
    title: 'Progress Tracking',
    description: 'Monitor your nutrition goals, track macro intake, and visualize your health journey with detailed analytics.',
    color: 'from-secondary-600 to-accent-500'
  },
  {
    icon: HeartIcon,
    title: 'Health Optimization',
    description: 'Get recommendations for healthier food alternatives and learn about the nutritional impact of your choices.',
    color: 'from-accent-600 to-primary-500'
  },
  {
    icon: ClockIcon,
    title: 'Meal Timing',
    description: 'Optimize meal timing for better metabolism and energy levels with personalized scheduling recommendations.',
    color: 'from-primary-500 to-accent-600'
  },
  {
    icon: UserGroupIcon,
    title: 'Family Planning',
    description: 'Create meal plans for your entire family with different dietary needs and preferences all in one place.',
    color: 'from-secondary-500 to-primary-600'
  }
]

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-white">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6"
          >
            <SparklesIcon className="w-4 h-4 mr-2" />
            Powerful Features
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-neutral-900 mb-6"
          >
            Everything You Need for
            <span className="gradient-text"> Optimal Nutrition</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-neutral-600 leading-relaxed"
          >
            Our comprehensive AI-powered platform provides all the tools you need 
            to transform your relationship with food and achieve your health goals.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="card h-full hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="text-lg font-semibold text-neutral-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-heading font-bold text-neutral-900 mb-4">
              Ready to Transform Your Nutrition?
            </h3>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              Join thousands of users who have already improved their health 
              with our AI-powered nutrition coaching platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="btn-primary text-lg px-8 py-4">
                Start Free Trial
              </button>
              <button className="btn-outline text-lg px-8 py-4">
                Learn More
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 