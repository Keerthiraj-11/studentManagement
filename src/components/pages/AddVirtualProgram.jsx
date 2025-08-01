import { useState } from 'react';
import { Loader2 } from 'lucide-react';

const AddVirtualProgram = ({ 
  availableYears, 
  virtualPrograms, 
  onCancel, 
  onSuccess, 
  api 
}) => {
  const [selectedYear, setSelectedYear] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAddProgram = async () => {
    if (!selectedYear) {
      setError('Please select a year');
      return;
    }

    try {
      setLoading(true);
      const newProgram = {
        _id: `virtualProgram${selectedYear.replace('-', '_')}`,
        name: `Virtual Program ${selectedYear}`,
        year: selectedYear,
        clusters: [
          { _id: "C1", name: "Cluster 1", medium: "English", schools: [] },
          { _id: "C2", name: "Cluster 2", medium: "Kannada", schools: [] },
          { _id: "C3", name: "Cluster 3", medium: "Kannada", schools: [] },
          { _id: "C4", name: "Cluster 4", medium: "Kannada", schools: [] },
          { _id: "C5", name: "Cluster 5", medium: "Kannada", schools: [] },
          { _id: "C7", name: "Cluster 7", medium: "Kannada", schools: [] },
          { _id: "C8", name: "Cluster 8", medium: "Kannada", schools: [] },
          { _id: "C11", name: "Cluster 11", medium: "Kannada", schools: [] }
        ]
      };

      const response = await api.post('/virtualProgram', newProgram);
      onSuccess(response.data); // Notify parent with new program
    } catch (err) {
      console.error('Error creating program:', err);
      setError(err.response?.data?.message || 'Failed to create program');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Add New Virtual Program</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Select Year</label>
          <select
            value={selectedYear}
            onChange={(e) => {
              setSelectedYear(e.target.value);
              setError(null);
            }}
            className="w-full p-2 border border-gray-300 text-black bg-gray-100 rounded-md focus:ring-red-800 focus:border-green-600"
            disabled={loading}
          >
            <option value="" >Select a year</option>
            {availableYears
              .filter(year => !virtualPrograms.some(p => p.year === year))
              .map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
          </select>
        </div>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        <div className="flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 border text-gray-800 border-gray-300 rounded-md  hover:border-red-600 hover:bg-orange-300"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={handleAddProgram}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-800 flex items-center"
            disabled={!selectedYear || loading}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Adding...
              </>
            ) : (
              'Add Program'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddVirtualProgram;
