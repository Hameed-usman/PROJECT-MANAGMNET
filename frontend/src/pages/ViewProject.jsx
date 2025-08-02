import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const ViewProject = () => {
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Load projects from localStorage
    const storedProjects = JSON.parse(localStorage.getItem('projects')) || [];
    setProjects(storedProjects);
  }, []);

  const handleRowClick = (id) => {
    navigate(`/project-detail/${id}`);
  };

  return (
    <div className="w-full p-4 sm:p-6 bg-gray-100 min-h-screen">
      <div className="bg-white p-4 sm:p-8 rounded-xl shadow-2xl w-full max-w-4xl sm:max-w-5xl mx-auto">
        <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-8 text-center tracking-tight">
          Project List
        </h2>
        {projects.length === 0 ? (
          <p className="text-center text-gray-600">No projects found.</p>
        ) : (
          <>
            {/* Desktop: Table Layout */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer Name</th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project Title</th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project Type</th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project Status</th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Date</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {projects.map((project) => (
                    <tr
                      key={project.id}
                      onClick={() => handleRowClick(project.id)}
                      className="hover:bg-blue-50 cursor-pointer transition duration-200"
                    >
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{project.customerName}</td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{project.projectTitle}</td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{project.projectTypeID}</td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{project.projectStatus}</td>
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
                      <span className="text-sm text-gray-900">{project.projectStatus}</span>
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
      </div>
    </div>
  );
};

export default ViewProject;