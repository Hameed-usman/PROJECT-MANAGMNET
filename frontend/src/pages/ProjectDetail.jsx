import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedProjects = JSON.parse(localStorage.getItem('projects')) || [];
    const foundProject = storedProjects.find((p) => p.id === id);
    setProject(foundProject);
  }, [id]);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      const storedProjects = JSON.parse(localStorage.getItem('projects')) || [];
      const updatedProjects = storedProjects.filter((p) => p.id !== id);
      localStorage.setItem('projects', JSON.stringify(updatedProjects));
      toast.success('Project deleted successfully!', {
        position: 'top-right',
        autoClose: 3000,
      });
      navigate('/projects');
    }
  };

  const handleEdit = () => {
    navigate(`/edit-project/${id}`);
  };

  if (!project) {
    return (
      <div className="w-full p-4 sm:p-6 bg-gray-100 min-h-screen">
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-5xl mx-auto">
          <p className="text-center text-gray-600">Project not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full p-4 sm:p-6 bg-gray-100 min-h-screen">
      <ToastContainer />
      <div className="bg-white p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-5xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 text-center tracking-tight">
          Project Details
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Customer Details</h3>
            <p><strong>Name:</strong> {project.customerName}</p>
            <p><strong>Phone Number:</strong> {project.phoneNumber}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Project Details</h3>
            <p><strong>Title:</strong> {project.projectTitle}</p>
            <p><strong>Type:</strong> {project.projectTypeID}</p>
            <p><strong>Status:</strong> {project.projectStatus}</p>
            <p><strong>Start Date:</strong> {new Date(project.startingDateTime).toLocaleString()}</p>
            {project.endingDateTime && (
              <p><strong>End Date:</strong> {new Date(project.endingDateTime).toLocaleString()}</p>
            )}
            <p><strong>Added By:</strong> {project.addedBy}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Domain Details</h3>
            <p><strong>Registrar:</strong> {project.domainRegistrarID}</p>
            <p><strong>Domain:</strong> {project.domain}</p>
            <p><strong>Username:</strong> {project.domainUsername}</p>
            <p><strong>Password:</strong> {project.domainPassword}</p>
            <p><strong>Expiry Date:</strong> {new Date(project.domainExpiryDate).toLocaleDateString()}</p>
            <p><strong>Control Panel:</strong> <a href={project.domainLink} className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">{project.domainLink}</a></p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Hosting Details</h3>
            <p><strong>Registrar:</strong> {project.hostingRegistrarID}</p>
            <p><strong>Plan:</strong> {project.hosting}</p>
            <p><strong>Username:</strong> {project.hostingUsername}</p>
            <p><strong>Password:</strong> {project.hostingPassword}</p>
            <p><strong>Expiry Date:</strong> {new Date(project.hostingExpiryDate).toLocaleDateString()}</p>
            <p><strong>Control Panel:</strong> <a href={project.hostingLink} className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">{project.hostingLink}</a></p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Admin Details</h3>
            <p><strong>Username:</strong> {project.adminUsername}</p>
            <p><strong>Password:</strong> {project.adminPassword}</p>
          </div>
        </div>
        <div className="flex justify-end space-x-4 mt-6">
          <button
            onClick={handleDelete}
            className="px-4 sm:px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition duration-200 font-semibold shadow-md hover:shadow-lg"
          >
            Delete Project
          </button>
          <button
            onClick={handleEdit}
            className="px-4 sm:px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-200 font-semibold shadow-md hover:shadow-lg"
          >
            Edit Project
          </button>
          <button
            onClick={() => navigate('/projects')}
            className="px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 font-semibold shadow-md hover:shadow-lg"
          >
            Back to Projects
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;