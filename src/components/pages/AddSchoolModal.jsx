import { useState } from 'react';
import { X, Check, Loader2 } from 'lucide-react';

const AddSchoolModal = ({ onClose, onSave, api }) => {
  const [schoolName, setSchoolName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = schoolName.trim();

    // Clear previous errors
    setError(null);

    // Frontend validation
    if (!trimmedName) {
      setError({
        code: 'EMPTY_NAME',
        message: 'School name cannot be empty',
        field: 'name'
      });
      return;
    }

    if (trimmedName.length < 3) {
      setError({
        code: 'NAME_TOO_SHORT',
        message: 'School name must be at least 3 characters',
        field: 'name'
      });
      return;
    }

    setLoading(true);

    try {
      // Create properly formatted request data
      const requestData = JSON.stringify({ name: trimmedName });

      const response = await api.post('/schools', requestData, {
        headers: {
          'Content-Type': 'application/json'
        },
        transformRequest: [(data) => data] // Bypass Axios automatic JSON serialization
      });

      if (response.data && response.data.success) {
        onSave(response.data.data);
        onClose();
      } else {
        throw new Error(response.data?.message || 'Invalid response from server');
      }
    } catch (err) {
      console.error('Error details:', {
        message: err.message,
        status: err.response?.status,
        data: err.response?.data,
      });

      // Handle specific error cases
      if (err.response?.data?.code === 'INVALID_JSON') {
        setError({
          code: 'INVALID_JSON',
          message: 'Invalid data format. Please try again.',
          field: 'name'
        });
      } else if (err.response?.data?.code === 'SCHOOL_EXISTS') {
        setError({
          code: 'SCHOOL_EXISTS',
          message: `School already exists: ${err.response.data.existingSchool.name}`,
          existingSchool: err.response.data.existingSchool
        });
      } else {
        setError({
          code: 'SERVER_ERROR',
          message: err.response?.data?.message || err.message || 'Failed to add school',
          field: 'name'
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Add New School</h3>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-700"
            disabled={loading}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="schoolName" className="block text-sm font-medium text-gray-700 mb-1">
              School Name *
            </label>
            <input
              id="schoolName"
              type="text"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                error?.field === 'name' 
                  ? 'border-red-500 focus:ring-red-500' 
                  : 'border-gray-300 focus:ring-indigo-500'
              }`}
              value={schoolName}
              onChange={(e) => {
                setSchoolName(e.target.value);
                setError(null);
              }}
              disabled={loading}
              autoFocus
            />
          </div>
          
          {error && (
            <div className="mb-4 text-red-500 text-sm">
              <p>{error.message}</p>
              {error.details && (
                <ul className="mt-1 list-disc list-inside text-xs">
                  {Object.entries(error.details).map(([field, message]) => (
                    <li key={field}>{message}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
          
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center disabled:opacity-50"
              disabled={loading || !schoolName.trim()}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Save School
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSchoolModal;