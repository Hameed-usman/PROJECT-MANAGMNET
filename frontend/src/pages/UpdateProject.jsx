import React from 'react';
import { useForm } from 'react-hook-form';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Disclosure, Transition } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/solid';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for redirection
const UpdateProject = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const navigate = useNavigate();

  // Simulated dropdown options (replace with API calls when backend is integrated)
  const projectTypes = ['Website', 'E-Commerce', 'Portfolio'];
  const domainRegistrars = ['GoDaddy', 'Namecheap'];
  const hostingRegistrars = ['Hostinger', 'Namecheap'];
  const projectStatuses = ['Ongoing', 'Completed', 'On Hold'];

  const onSubmit = (data) => {
    // Generate a unique ID for the project (e.g., timestamp or UUID)
    const projectWithId = { id: Date.now().toString(), ...data };

    // Retrieve existing projects from localStorage or initialize empty array
    const existingProjects = JSON.parse(localStorage.getItem('projects')) || [];
    // Add new project
    const updatedProjects = [...existingProjects, projectWithId];
    // Save to localStorage
    localStorage.setItem('projects', JSON.stringify(updatedProjects));

    console.log('Form Data:', projectWithId);
    toast.success('Project and customer data added successfully!', {
      position: 'top-right',
      autoClose: 3000,
    });
    reset();
    // Redirect to /view-project after submission
    navigate('/projects');
  };

  return (
    <div className="w-full p-4 sm:p-6 bg-gray-100 min-h-screen">
      <ToastContainer />
      <div className="bg-white p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-5xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 text-center tracking-tight">
          Add New Project and Customer
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
          {/* Customer Information */}
          <Disclosure defaultOpen>
            {({ open }) => (
              <>
                <Disclosure.Button className="flex justify-between w-full px-4 py-2 text-base sm:text-lg font-semibold text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <span>Customer Details</span>
                  <ChevronDownIcon
                    className={`w-5 sm:w-6 h-5 sm:h-6 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                  />
                </Disclosure.Button>
                <Transition
                  enter="transition ease-out duration-200"
                  enterFrom="opacity-0 -translate-y-2"
                  enterTo="opacity-100 translate-y-0"
                  leave="transition ease-in duration-150"
                  leaveFrom="opacity-100 translate-y-0"
                  leaveTo="opacity-0 -translate-y-2"
                >
                  <Disclosure.Panel className="px-4 pt-4 pb-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Customer Name</label>
                        <input
                          type="text"
                          {...register('customerName', {
                            required: 'Customer name is required',
                            minLength: { value: 2, message: 'Name must be at least 2 characters' },
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.customerName ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter customer name"
                        />
                        {errors.customerName && (
                          <p className="mt-1 text-sm text-red-600">{errors.customerName.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                        <input
                          type="tel"
                          {...register('phoneNumber', {
                            required: 'Phone number is required',
                            pattern: {
                              value: /^\+?[1-9]\d{1,14}$/,
                              message: 'Enter a valid phone number (e.g., +1234567890)',
                            },
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="+1234567890"
                        />
                        {errors.phoneNumber && (
                          <p className="mt-1 text-sm text-red-600">{errors.phoneNumber.message}</p>
                        )}
                      </div>
                    </div>
                  </Disclosure.Panel>
                </Transition>
              </>
            )}
          </Disclosure>

          {/* Project Information */}
          <Disclosure defaultOpen>
            {({ open }) => (
              <>
                <Disclosure.Button className="flex justify-between w-full px-4 py-2 text-base sm:text-lg font-semibold text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <span>Project Details</span>
                  <ChevronDownIcon
                    className={`w-5 sm:w-6 h-5 sm:h-6 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                  />
                </Disclosure.Button>
                <Transition
                  enter="transition ease-out duration-200"
                  enterFrom="opacity-0 -translate-y-2"
                  enterTo="opacity-100 translate-y-0"
                  leave="transition ease-in duration-150"
                  leaveFrom="opacity-100 translate-y-0"
                  leaveTo="opacity-0 -translate-y-2"
                >
                  <Disclosure.Panel className="px-4 pt-4 pb-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Project Title</label>
                        <input
                          type="text"
                          {...register('projectTitle', {
                            required: 'Project title is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.projectTitle ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter project title"
                        />
                        {errors.projectTitle && (
                          <p className="mt-1 text-sm text-red-600">{errors.projectTitle.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Project Type</label>
                        <select
                          {...register('projectTypeID', {
                            required: 'Project type is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.projectTypeID ? 'border-red-500' : 'border-gray-300'
                          }`}
                        >
                          <option value="">Select project type</option>
                          {projectTypes.map((type) => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                        {errors.projectTypeID && (
                          <p className="mt-1 text-sm text-red-600">{errors.projectTypeID.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Project Status</label>
                        <select
                          {...register('projectStatus', {
                            required: 'Project status is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.projectStatus ? 'border-red-500' : 'border-gray-300'
                          }`}
                        >
                          <option value="">Select project status</option>
                          {projectStatuses.map((status) => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                        {errors.projectStatus && (
                          <p className="mt-1 text-sm text-red-600">{errors.projectStatus.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Start Date</label>
                        <input
                          type="datetime-local"
                          {...register('startingDateTime', {
                            required: 'Start date is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.startingDateTime ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {errors.startingDateTime && (
                          <p className="mt-1 text-sm text-red-600">{errors.startingDateTime.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">End Date (Optional)</label>
                        <input
                          type="datetime-local"
                          {...register('endingDateTime')}
                          className="mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 border-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Added By</label>
                        <input
                          type="text"
                          {...register('addedBy', {
                            required: 'Added by is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.addedBy ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter admin username"
                        />
                        {errors.addedBy && (
                          <p className="mt-1 text-sm text-red-600">{errors.addedBy.message}</p>
                        )}
                      </div>
                    </div>
                  </Disclosure.Panel>
                </Transition>
              </>
            )}
          </Disclosure>

          {/* Domain Information */}
          <Disclosure defaultOpen>
            {({ open }) => (
              <>
                <Disclosure.Button className="flex justify-between w-full px-4 py-2 text-base sm:text-lg font-semibold text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <span>Domain Details</span>
                  <ChevronDownIcon
                    className={`w-5 sm:w-6 h-5 sm:h-6 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                  />
                </Disclosure.Button>
                <Transition
                  enter="transition ease-out duration-200"
                  enterFrom="opacity-0 -translate-y-2"
                  enterTo="opacity-100 translate-y-0"
                  leave="transition ease-in duration-150"
                  leaveFrom="opacity-100 translate-y-0"
                  leaveTo="opacity-0 -translate-y-2"
                >
                  <Disclosure.Panel className="px-4 pt-4 pb-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Domain Registrar</label>
                        <select
                          {...register('domainRegistrarID', {
                            required: 'Domain registrar is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.domainRegistrarID ? 'border-red-500' : 'border-gray-300'
                          }`}
                        >
                          <option value="">Select domain registrar</option>
                          {domainRegistrars.map((registrar) => (
                            <option key={registrar} value={registrar}>{registrar}</option>
                          ))}
                        </select>
                        {errors.domainRegistrarID && (
                          <p className="mt-1 text-sm text-red-600">{errors.domainRegistrarID.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Domain</label>
                        <input
                          type="text"
                          {...register('domain', {
                            required: 'Domain is required',
                            pattern: {
                              value: /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/)?$/,
                              message: 'Enter a valid domain (e.g., www.example.com)',
                            },
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.domain ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="www.example.com"
                        />
                        {errors.domain && (
                          <p className="mt-1 text-sm text-red-600">{errors.domain.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Domain Username</label>
                        <input
                          type="text"
                          {...register('domainUsername', {
                            required: 'Domain username is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.domainUsername ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter domain username"
                        />
                        {errors.domainUsername && (
                          <p className="mt-1 text-sm text-red-600">{errors.domainUsername.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Domain Password</label>
                        <input
                          type="password"
                          {...register('domainPassword', {
                            required: 'Domain password is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.domainPassword ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter domain password"
                        />
                        {errors.domainPassword && (
                          <p className="mt-1 text-sm text-red-600">{errors.domainPassword.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Domain Expiry Date</label>
                        <input
                          type="date"
                          {...register('domainExpiryDate', {
                            required: 'Domain expiry date is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.domainExpiryDate ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {errors.domainExpiryDate && (
                          <p className="mt-1 text-sm text-red-600">{errors.domainExpiryDate.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Domain Control Panel Link</label>
                        <input
                          type="url"
                          {...register('domainLink', {
                            required: 'Domain control panel link is required',
                            pattern: {
                              value: /^https?:\/\/.+$/,
                              message: 'Enter a valid URL (e.g., https://example.com)',
                            },
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.domainLink ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="https://example.com"
                        />
                        {errors.domainLink && (
                          <p className="mt-1 text-sm text-red-600">{errors.domainLink.message}</p>
                        )}
                      </div>
                    </div>
                  </Disclosure.Panel>
                </Transition>
              </>
            )}
          </Disclosure>

          {/* Hosting Information */}
          <Disclosure defaultOpen>
            {({ open }) => (
              <>
                <Disclosure.Button className="flex justify-between w-full px-4 py-2 text-base sm:text-lg font-semibold text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <span>Hosting Details</span>
                  <ChevronDownIcon
                    className={`w-5 sm:w-6 h-5 sm:h-6 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                  />
                </Disclosure.Button>
                <Transition
                  enter="transition ease-out duration-200"
                  enterFrom="opacity-0 -translate-y-2"
                  enterTo="opacity-100 translate-y-0"
                  leave="transition ease-in duration-150"
                  leaveFrom="opacity-100 translate-y-0"
                  leaveTo="opacity-0 -translate-y-2"
                >
                  <Disclosure.Panel className="px-4 pt-4 pb-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Hosting Registrar</label>
                        <select
                          {...register('hostingRegistrarID', {
                            required: 'Hosting registrar is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.hostingRegistrarID ? 'border-red-500' : 'border-gray-300'
                          }`}
                        >
                          <option value="">Select hosting registrar</option>
                          {hostingRegistrars.map((registrar) => (
                            <option key={registrar} value={registrar}>{registrar}</option>
                          ))}
                        </select>
                        {errors.hostingRegistrarID && (
                          <p className="mt-1 text-sm text-red-600">{errors.hostingRegistrarID.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Hosting Plan</label>
                        <input
                          type="text"
                          {...register('hosting', {
                            required: 'Hosting plan is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.hosting ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter hosting plan"
                        />
                        {errors.hosting && (
                          <p className="mt-1 text-sm text-red-600">{errors.hosting.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Hosting Username</label>
                        <input
                          type="text"
                          {...register('hostingUsername', {
                            required: 'Hosting username is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.hostingUsername ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter hosting username"
                        />
                        {errors.hostingUsername && (
                          <p className="mt-1 text-sm text-red-600">{errors.hostingUsername.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Hosting Password</label>
                        <input
                          type="password"
                          {...register('hostingPassword', {
                            required: 'Hosting password is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.hostingPassword ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter hosting password"
                        />
                        {errors.hostingPassword && (
                          <p className="mt-1 text-sm text-red-600">{errors.hostingPassword.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Hosting Expiry Date</label>
                        <input
                          type="date"
                          {...register('hostingExpiryDate', {
                            required: 'Hosting expiry date is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.hostingExpiryDate ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {errors.hostingExpiryDate && (
                          <p className="mt-1 text-sm text-red-600">{errors.hostingExpiryDate.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Hosting Control Panel Link</label>
                        <input
                          type="url"
                          {...register('hostingLink', {
                            required: 'Hosting control panel link is required',
                            pattern: {
                              value: /^https?:\/\/.+$/,
                              message: 'Enter a valid URL (e.g., https://example.com)',
                            },
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.hostingLink ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="https://example.com"
                        />
                        {errors.hostingLink && (
                          <p className="mt-1 text-sm text-red-600">{errors.hostingLink.message}</p>
                        )}
                      </div>
                    </div>
                  </Disclosure.Panel>
                </Transition>
              </>
            )}
          </Disclosure>

          {/* Admin Information */}
          <Disclosure defaultOpen>
            {({ open }) => (
              <>
                <Disclosure.Button className="flex justify-between w-full px-4 py-2 text-base sm:text-lg font-semibold text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <span>Admin Details</span>
                  <ChevronDownIcon
                    className={`w-5 sm:w-6 h-5 sm:h-6 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                  />
                </Disclosure.Button>
                <Transition
                  enter="transition ease-out duration-200"
                  enterFrom="opacity-0 -translate-y-2"
                  enterTo="opacity-100 translate-y-0"
                  leave="transition ease-in duration-150"
                  leaveFrom="opacity-100 translate-y-0"
                  leaveTo="opacity-0 -translate-y-2"
                >
                  <Disclosure.Panel className="px-4 pt-4 pb-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Admin Username</label>
                        <input
                          type="text"
                          {...register('adminUsername', {
                            required: 'Admin username is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.adminUsername ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter admin username"
                        />
                        {errors.adminUsername && (
                          <p className="mt-1 text-sm text-red-600">{errors.adminUsername.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Admin Password</label>
                        <input
                          type="password"
                          {...register('adminPassword', {
                            required: 'Admin password is required',
                          })}
                          className={`mt-1 block w-full px-3 sm:px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ${
                            errors.adminPassword ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter admin password"
                        />
                        {errors.adminPassword && (
                          <p className="mt-1 text-sm text-red-600">{errors.adminPassword.message}</p>
                        )}
                      </div>
                    </div>
                  </Disclosure.Panel>
                </Transition>
              </>
            )}
          </Disclosure>

          {/* Form Actions */}
          <div className="flex justify-end space-x-4 mt-6">
            <button
           
              type="button"
              onClick={()   => navigate('/projects')}
              className="px-4 sm:px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 transition duration-200"
            >
              Back
            </button>
            <button
              type="submit"
              className="px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProject;