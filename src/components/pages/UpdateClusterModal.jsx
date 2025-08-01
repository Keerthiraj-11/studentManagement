import { useState, useEffect } from 'react';
import { X, Check, Loader2 } from 'lucide-react';

const UpdateClusterModal = ({ cluster, onClose, onUpdate, api }) => {
  const [medium, setMedium] = useState(cluster.medium || 'Kannada');
  const [availableSchools, setAvailableSchools] = useState([]);
  const [selectedSchools, setSelectedSchools] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingSchools, setFetchingSchools] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const response = await api.get('/schools');
        setAvailableSchools(response.data);
        
        // Preselect schools that are already in the cluster
        const existingSchoolIds = cluster.schools?.map(school => school._id) || [];
        setSelectedSchools(existingSchoolIds);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch schools');
      } finally {
        setFetchingSchools(false);
      }
    };

    fetchSchools();
  }, [cluster, api]);

  const handleSchoolToggle = (schoolId) => {
    setSelectedSchools(prev => 
      prev.includes(schoolId) 
        ? prev.filter(id => id !== schoolId) 
        : [...prev, schoolId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const updatedCluster = {
        ...cluster,
        medium,
        schools: selectedSchools.map(schoolId => {
          const school = availableSchools.find(s => s._id === schoolId);
          return {
            _id: schoolId,
            name: school.name,
            grades: {
              '9th': [],
              '10th': []
            }
          };
        })
      };

      await api.put(`/virtualProgram/clusters/${cluster._id}`, updatedCluster);
      onUpdate(updatedCluster);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update cluster');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Update Cluster: {cluster.name}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Medium
            </label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={medium}
              onChange={(e) => setMedium(e.target.value)}
            >
              <option value="Kannada">Kannada</option>
              <option value="English">English</option>
            </select>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Schools
            </label>
            
            {fetchingSchools ? (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
              </div>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {availableSchools.map(school => (
                  <div key={school._id} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`school-${school._id}`}
                      checked={selectedSchools.includes(school._id)}
                      onChange={() => handleSchoolToggle(school._id)}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                    />
                    <label htmlFor={`school-${school._id}`} className="ml-2 text-sm text-gray-700">
                      {school.name}
                    </label>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {error && (
            <div className="mb-4 text-red-500 text-sm">{error}</div>
          )}
          
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Updating...
                </>
              ) : (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Update Cluster
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateClusterModal;