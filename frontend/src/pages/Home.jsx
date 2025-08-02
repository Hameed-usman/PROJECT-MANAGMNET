import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useId, useCallback } from 'react';
import Particles from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import Navbar from '../components/Navbar';

const Home = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const particlesOptions = {
    particles: {
      number: { value: 50, density: { enable: true, value_area: 800 } },
      color: { value: ['#1E3A8A', '#3B82F6', '#FFFFFF'] },
      shape: { type: 'circle' },
      opacity: { value: 0.5, random: true },
      size: { value: 3, random: true },
      move: {
        enable: true,
        speed: 2,
        direction: 'none',
        random: false,
        straight: false,
        out_mode: 'out',
      },
      links: {
        enable: true,
        distance: 150,
        color: '#FFFFFF',
        opacity: 0.4,
        width: 1,
      },
    },
    interactivity: {
      events: {
        onhover: { enable: true, mode: 'grab' },
        onclick: { enable: true, mode: 'push' },
      },
      modes: {
        grab: { distance: 200, links: { opacity: 0.7 } },
        push: { quantity: 4 },
      },
    },
    detectRetina: true,
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-900 to-black text-white">
      {/* Particle Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particlesOptions}
        className="absolute inset-0 z-0"
      />
      <Navbar />
      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 sm:px-6 lg:px-8">
        <motion.h1
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          Empower Your Projects with <span className="text-blue-400">ProjectHub</span>
        </motion.h1>
        <motion.p
          className="text-lg sm:text-xl lg:text-2xl text-gray-200 mb-8 max-w-3xl"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          Seamlessly create, track, and manage your projects with our intuitive platform designed for efficiency and innovation.
        </motion.p>
        <motion.div
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        >
          <Link to="/customers">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold text-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
              Start a New Project
            </button>
          </Link>
          <Link to="/projects">
            <button className="px-8 py-3 bg-white text-blue-900 rounded-full font-semibold text-lg hover:bg-gray-100 focus:outline-none focus:ring-4 focus:ring-blue-300 transition duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
              Explore Projects
            </button>
          </Link>
        </motion.div>
      </section>
      {/* Features Section */}
      <section className="relative z-10 py-16 bg-white text-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Why Choose ProjectHub?
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              className="p-6 bg-blue-50 rounded-xl shadow-lg hover:shadow-xl transition duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold text-blue-900 mb-4">Easy Project Creation</h3>
              <p className="text-gray-600">Quickly set up projects with our user-friendly form, capturing all essential details in one place.</p>
            </motion.div>
            <motion.div
              className="p-6 bg-blue-50 rounded-xl shadow-lg hover:shadow-xl transition duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold text-blue-900 mb-4">Real-Time Tracking</h3>
              <p className="text-gray-600">Monitor project progress with clear status updates and detailed insights at your fingertips.</p>
            </motion.div>
            <motion.div
              className="p-6 bg-blue-50 rounded-xl shadow-lg hover:shadow-xl transition duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold text-blue-900 mb-4">Secure Management</h3>
              <p className="text-gray-600">Safely manage domains, hosting, and admin details with our secure platform.</p>
            </motion.div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="relative z-10 py-16 bg-blue-800 text-white text-center">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Ready to Transform Your Workflow?
        </motion.h2>
        <motion.p
          className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Join ProjectHub today and take control of your projects like never before.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link to="/customers">
            <button className="px-8 py-3 bg-white text-blue-900 rounded-full font-semibold text-lg hover:bg-gray-100 focus:outline-none focus:ring-4 focus:ring-white transition duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
              Get Started Now
            </button>
          </Link>
        </motion.div>
      </section>
     
    </div>
  );
};

export default Home;