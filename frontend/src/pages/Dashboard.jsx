import React, { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Dashboard = ({ isSidebarOpen }) => {
  const [projects, setProjects] = useState([]);
  const [customers, setCustomers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Load data from localStorage (placeholder for API)
    const storedProjects = JSON.parse(localStorage.getItem('projects')) || [];
    const storedCustomers = JSON.parse(localStorage.getItem('customers')) || [];
    setProjects(storedProjects.slice(0, 5)); // Show up to 5 recent projects
    setCustomers(storedCustomers);
  }, []);

  const handleRowClick = (id) => {
    navigate(`/project-detail/${id}`);
  };

  const handleAddCustomer = () => {
    navigate('/customers');
  };

  const handleAddProject = () => {
    navigate('/projects');
  };

  return (
    <div className="w-full min-h-screen bg-gray-100">
      <motion.div
        className={`p-4 sm:p-6 transition-all duration-300 ${
          isSidebarOpen ? 'ml-64 sm:ml-64' : 'ml-16 sm:ml-64'
        }`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="bg-white relative right-20 p-4 sm:p-8 rounded-xl shadow-2xl w-full max-w-4xl sm:max-w-5xl mx-auto">
          <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 text-center tracking-tight">
            Dashboard
          </h2>
          {/* Summary Widgets */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <motion.div
              className="p-4 bg-blue-50 rounded-lg shadow-md hover:shadow-lg transition duration-200"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-blue-700">Total Projects</h3>
              <p className="text-2xl text-gray-900">{projects.length}</p>
            </motion.div>
            <motion.div
              className="p-4 bg-blue-50 rounded-lg shadow-md hover:shadow-lg transition duration-200"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <h3 className="text-lg font-semibold text-blue-700">Total Customers</h3>
              <p className="text-2xl text-gray-900">{customers.length}</p>
            </motion.div>
            <motion.div
              className="p-4 bg-blue-50 rounded-lg shadow-md hover:shadow-lg transition duration-200"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-blue-700">Active Projects</h3>
              <p className="text-2xl text-gray-900">
                {projects.filter((p) => p.projectStatus === 'Ongoing').length}
              </p>
            </motion.div>
          </div>
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <button
              onClick={handleAddCustomer}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Add Customer
            </button>
            <button
              onClick={handleAddProject}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Add Project
            </button>
          </div>
          {/* Recent Projects */}
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Recent Projects</h3>
          {projects.length === 0 ? (
            <p className="text-center text-gray-600">No projects found.</p>
          ) : (
            <>
              {/* Desktop: Table Layout */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Customer Name
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Project Title
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Project Type
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Start Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {projects.map((project) => (
                      <tr
                        key={project.id}
                        onClick={() => handleRowClick(project.id)}
                        className="hover:bg-blue-50 cursor-pointer transition duration-200"
                      >
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {project.customerName}
                        </td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {project.projectTitle}
                        </td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {project.projectTypeID}
                        </td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <span
                            className={`${
                              project.projectStatus === 'Completed'
                                ? 'text-green-600'
                                : project.projectStatus === 'Ongoing'
                                ? 'text-blue-600'
                                : 'text-red-600'
                            }`}
                          >
                            {project.projectStatus}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(project.startingDateTime).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Mobile: Card Layout */}
              <div className="block sm:hidden space-y-4">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    onClick={() => handleRowClick(project.id)}
                    className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg hover:bg-blue-50 cursor-pointer transition duration-200"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div className="flex flex-col space-y-2">
                      <div className="flex justify-between">
                        <span className="text-xs font-medium text-gray-500 uppercase">Customer</span>
                        <span className="text-sm text-gray-900">{project.customerName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs font-medium text-gray-500 uppercase">Title</span>
                        <span className="text-sm text-gray-900">{project.projectTitle}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs font-medium text-gray-500 uppercase">Type</span>
                        <span className="text-sm text-gray-900">{project.projectTypeID}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs font-medium text-gray-500 uppercase">Status</span>
                        <span
                          className={`text-sm ${
                            project.projectStatus === 'Completed'
                              ? 'text-green-600'
                              : project.projectStatus === 'Ongoing'
                              ? 'text-blue-600'
                              : 'text-red-600'
                          }`}
                        >
                          {project.projectStatus}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs font-medium text-gray-500 uppercase">Start Date</span>
                        <span className="text-sm text-gray-900">
                          {new Date(project.startingDateTime).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </>
          )}
          <Outlet />
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;