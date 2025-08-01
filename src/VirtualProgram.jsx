import { Monitor, ChevronRight, Users, Loader2, AlertCircle, Plus, ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import ClusterTable from './components/ClusterTable';
import AddVirtualProgram from './components/pages/AddVirtualProgram';
import AddSchoolModal from './components/pages/AddSchoolModal';
import UpdateClusterModal from './components/pages/UpdateClusterModal';

// Create axios instance with base URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

const VirtualProgram = () => {
  const [virtualPrograms, setVirtualPrograms] = useState([]);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [selectedCluster, setSelectedCluster] = useState(null);
  const [loading, setLoading] = useState({
    initialLoad: true,
    programDetails: false,
    backendStatus: 'checking',
    addingProgram: false
  });
  const [error, setError] = useState(null);
  const [showAddProgramModal, setShowAddProgramModal] = useState(false);
  const [selectedYear, setSelectedYear] = useState('');
  const [showAddSchoolModal, setShowAddSchoolModal] = useState(false);
  const [showUpdateClusterModal, setShowUpdateClusterModal] = useState(false);
  const [selectedClusterForUpdate, setSelectedClusterForUpdate] = useState(null);

  const availableYears = ['2023-24', '2024-25', '2025-26', '2026-27'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading({
          initialLoad: true,
          programDetails: false,
          backendStatus: 'connecting',
          addingProgram: false
        });

        await api.get('/health');
        const response = await api.get('/virtualProgram');
        setVirtualPrograms(response.data);
        setLoading(prev => ({ ...prev, initialLoad: false, backendStatus: 'connected' }));

      } catch (err) {
        console.error('API Error:', err);

        const errorMessage = err.response?.data?.message || 
          err.message || 
          'Failed to connect to backend';

        setError(errorMessage);
        setLoading({
          initialLoad: false,
          programDetails: false,
          backendStatus: 'disconnected',
          addingProgram: false
        });

        setVirtualPrograms([{
          _id: 'fallback_program',
          name: 'Demo Program',
          year: `${new Date().getFullYear()}-${(new Date().getFullYear() + 1).toString().slice(2)}`,
          clusters: []
        }]);
      }
    };

    fetchData();
  }, []);

  if (loading.initialLoad) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        <p className="mt-2">Connecting to backend ({loading.backendStatus})...</p>
      </div>
    );
  }

  if (error && virtualPrograms.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 p-4">
        <AlertCircle className="h-8 w-8 text-red-500 mb-2" />
        <p className="text-red-500 text-center">Server is busy, Please try again after Sometime</p>
        <p className="text-sm text-gray-600 mt-2">
          Backend status: <span className="font-medium">{loading.backendStatus}</span>
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4">
      {!selectedProgram ? (
        <>
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-800 flex items-center">
              <Monitor className="h-6 w-6 text-purple-600 mr-2" />
              Virtual Programs
            </h1>
            {loading.backendStatus === 'connected' && (
              <button 
                onClick={() => setShowAddProgramModal(true)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Virtual Program
              </button>
            )}
          </div>

          {loading.backendStatus !== 'connected' && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-yellow-400 mr-2" />
                <p className="text-sm text-yellow-700">
                  Server is busy, Please try again after Sometime. Showing demo data.
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {virtualPrograms.map((program) => (
              <div 
                key={program._id} 
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedProgram(program)}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">{program.name}</h3>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                    {program.year}
                  </span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Users className="h-4 w-4 mr-2 text-indigo-500" />
                  <span className="text-sm">Click to view details</span>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : !selectedCluster ? (
        <>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <button 
                onClick={() => setSelectedProgram(null)}
                className="flex items-center text-indigo-600 hover:text-indigo-800"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Programs
              </button>
              <h1 className="text-2xl font-bold text-gray-800 flex items-center ml-4">
                <Monitor className="h-6 w-6 text-purple-600 mr-2" />
                {selectedProgram.name}
              </h1>
            </div>
            <button
              onClick={() => setShowAddSchoolModal(true)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add School
            </button>
          </div>

          {loading.backendStatus !== 'connected' && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-yellow-400 mr-2" />
                <p className="text-sm text-yellow-700">
                  Server is busy, Please try again after Sometime. Showing demo data.
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {selectedProgram.clusters?.map((cluster) => (
              <div 
                key={cluster._id} 
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedCluster(cluster)}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">{cluster.name}</h3>
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
                    {cluster.schools?.length || 0} Schools
                  </span>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <span className="text-sm w-24">9th Grade:</span>
                    <span className="text-sm font-medium">
                      {cluster.schools?.reduce((total, school) => 
                        total + (school.grades?.['9th']?.length || 0), 0) || 0}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="text-sm w-24">10th Grade:</span>
                    <span className="text-sm font-medium">
                      {cluster.schools?.reduce((total, school) => 
                        total + (school.grades?.['10th']?.length || 0), 0) || 0}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-800 pt-2 border-t border-gray-100">
                    <Users className="h-4 w-4 mr-2 text-indigo-500" />
                    <span className="text-sm font-medium">
                      Total: {cluster.schools?.reduce((total, school) => 
                        total + (school.grades?.['9th']?.length || 0) + (school.grades?.['10th']?.length || 0), 0) || 0}
                    </span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-500">Medium: {cluster.medium || 'NULL'}</span>
                  <div className="flex space-x-2">
                    <button
                      className="text-xs px-2 py-1 bg-purple-100 text-purple-800 rounded hover:bg-purple-200"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedClusterForUpdate(cluster);
                        setShowUpdateClusterModal(true);
                      }}
                    >
                      Update Cluster
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800">Schools Overview</h2>
            </div>
            <div className="p-4">
              {selectedProgram.clusters?.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">School Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cluster</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">9th Grade</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">10th Grade</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {selectedProgram.clusters.flatMap(cluster => 
                        cluster.schools?.map(school => {
                          const grade9Count = school.grades?.['9th']?.length || 0;
                          const grade10Count = school.grades?.['10th']?.length || 0;
                          return (
                            <tr key={school._id}>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {school.name}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                {cluster.name}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                {grade9Count}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                {grade10Count}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {grade9Count + grade10Count}
                              </td>
                            </tr>
                          );
                        }) || []
                      )}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No schools data available
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <ClusterTable 
          cluster={selectedCluster} 
          onBack={() => setSelectedCluster(null)}
        />
      )}

      {/* Add Program Modal */}
      {showAddProgramModal && (
        <AddVirtualProgram
          availableYears={availableYears}
          virtualPrograms={virtualPrograms}
          api={api}
          onCancel={() => {
            setShowAddProgramModal(false);
            setSelectedYear('');
            setError(null);
          }}
          onSuccess={(newProgram) => {
            setVirtualPrograms(prev => [...prev, newProgram]);
            setShowAddProgramModal(false);
            setSelectedYear('');
            setError(null);
          }}
        />
      )}

      {/* Add School Modal */}
      {showAddSchoolModal && (
        <AddSchoolModal
          onClose={() => setShowAddSchoolModal(false)}
          onSave={(newSchool) => {
            setShowAddSchoolModal(false);
          }}
          api={api}
        />
      )}

      {/* Update Cluster Modal */}
      {showUpdateClusterModal && selectedClusterForUpdate && (
        <UpdateClusterModal
          cluster={selectedClusterForUpdate}
          onClose={() => {
            setShowUpdateClusterModal(false);
            setSelectedClusterForUpdate(null);
          }}
          onUpdate={(updatedCluster) => {
            // Update the cluster in the state
            setVirtualPrograms(prev => prev.map(program => {
              if (program._id === selectedProgram._id) {
                return {
                  ...program,
                  clusters: program.clusters.map(c => 
                    c._id === updatedCluster._id ? updatedCluster : c
                  )
                };
              }
              return program;
            }));
            setShowUpdateClusterModal(false);
            setSelectedClusterForUpdate(null);
          }}
          api={api}
        />
      )}
    </div>
  );
};

export default VirtualProgram;