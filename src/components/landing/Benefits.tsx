'use client'

import { motion } from 'framer-motion'
import { 
  HeartIcon,
  ClockIcon,
  CurrencyDollarIcon,
  TrophyIcon,
  ShieldCheckIcon,
  LightBulbIcon 
} from '@heroicons/react/24/outline'

const benefits = [
  {
    icon: HeartIcon,
    title: 'Improved Health Outcomes',
    description: 'Better nutrition leads to increased energy, improved mood, and reduced risk of chronic diseases.',
    stats: '87% report improved energy levels',
    color: 'from-red-500 to-pink-500'
  },
  {
    icon: ClockIcon,
    title: 'Save Time & Effort',
    description: 'Automated meal planning and grocery lists save hours of planning and decision fatigue.',
    stats: 'Save 5+ hours per week',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: CurrencyDollarIcon,
    title: 'Reduce Food Waste',
    description: 'Smart planning reduces food waste and helps you stick to your grocery budget.',
    stats: '30% reduction in food waste',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: TrophyIcon,
    title: 'Achieve Goals Faster',
    description: 'Personalized plans help you reach your health and fitness goals more efficiently.',
    stats: '3x more likely to reach goals',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Evidence-Based Guidance',
    description: 'All recommendations are based on latest nutritional science and research.',
    stats: 'Backed by 500+ studies',
    color: 'from-purple-500 to-indigo-500'
  },
  {
    icon: LightBulbIcon,
    title: 'Learn & Understand',
    description: 'Gain deep insights into nutrition and develop lasting healthy eating habits.',
    stats: '92% develop lasting habits',
    color: 'from-amber-500 to-yellow-500'
  }
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Working Mom',
    image: '👩‍💼',
    quote: 'NutriCoach.AI completely transformed how I plan meals for my family. The AI suggestions are spot-on and save me so much time.',
    result: 'Lost 15 lbs in 3 months'
  },
  {
    name: 'Mike Chen',
    role: 'Fitness Enthusiast',
    image: '🏋️‍♂️',
    quote: 'The macro tracking and meal optimization features helped me reach my fitness goals faster than ever before.',
    result: 'Gained 8 lbs of muscle'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Diabetes Management',
    image: '👩‍⚕️',
    quote: 'Managing my diabetes became so much easier with personalized meal plans that keep my blood sugar stable.',
    result: 'Improved A1C by 1.2%'
  }
]

export function Benefits() {
  return (
    <section id="benefits" className="py-20 lg:py-32 bg-white">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-accent-100 text-accent-700 text-sm font-medium mb-6"
          >
            <TrophyIcon className="w-4 h-4 mr-2" />
            Real Results
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-neutral-900 mb-6"
          >
            Transform Your Life with
            <span className="gradient-text"> Smarter Nutrition</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-neutral-600 leading-relaxed"
          >
            Join thousands of users who have transformed their health, saved time, 
            and achieved their goals with our AI-powered nutrition platform.
          </motion.p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="card h-full hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${benefit.color} flex items-center justify-center mb-4`}>
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="text-lg font-semibold text-neutral-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed mb-4">
                  {benefit.description}
                </p>
                <div className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-2 rounded-lg inline-block">
                  {benefit.stats}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 lg:p-12"
        >
          <h3 className="text-2xl lg:text-3xl font-heading font-bold text-neutral-900 text-center mb-12">
            Real Stories from Real Users
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200"
              >
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-3">{testimonial.image}</div>
                  <div>
                    <h4 className="font-semibold text-neutral-900">{testimonial.name}</h4>
                    <p className="text-sm text-neutral-600">{testimonial.role}</p>
                  </div>
                </div>
                
                <blockquote className="text-neutral-700 italic mb-4">
                  "{testimonial.quote}"
                </blockquote>
                
                <div className="text-sm font-semibold text-secondary-600 bg-secondary-50 px-3 py-2 rounded-lg inline-block">
                  {testimonial.result}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20"
        >
          {[
            { number: '50K+', label: 'Active Users' },
            { number: '1M+', label: 'Meals Planned' },
            { number: '95%', label: 'Success Rate' },
            { number: '4.9/5', label: 'User Rating' }
          ].map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl lg:text-4xl font-heading font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-neutral-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
} 