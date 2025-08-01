import { GraduationCap, ChevronRight, Users, Settings, FileText } from 'lucide-react';

const ScholarProgram = () => {
  // Scholarship data
  const scholarships = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    name: `Scholarship-${i + 1}`,
    students: Math.floor(Math.random() * 30) + 10,
    amount: `$${Math.floor(Math.random() * 5000) + 1000}`
  }));

  // Demo table data
  const tableData = [
    { id: 1, program: 'Merit Scholarship', students: 24, status: 'Active' },
    { id: 2, program: 'Need-Based Scholarship', students: 18, status: 'Active' },
    { id: 3, program: 'Sports Scholarship', students: 32, status: 'Active' },
    { id: 4, program: 'Arts Scholarship', students: 15, status: 'Pending' },
    { id: 5, program: 'Research Scholarship', students: 27, status: 'Active' }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center">
          <GraduationCap className="h-6 w-6 text-green-600 mr-2" />
          Scholar Program
        </h1>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            Add New Scholarship
          </button>
          <button className="px-4 py-2 border border-gray-300 text-white rounded-lg hover:bg-gray-50 transition-colors">
            Export Data
          </button>
        </div>
      </div>

      {/* Scholarship Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {scholarships.map((scholarship) => (
          <div key={scholarship.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{scholarship.name}</h3>
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                {scholarship.amount}
              </span>
            </div>
            
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center text-gray-600">
                <Users className="h-4 w-4 mr-2 text-indigo-500" />
                <span className="text-sm">{scholarship.students} Students</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
              <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
                View Details <ChevronRight className="h-4 w-4 ml-1" />
              </button>
              <div className="flex space-x-2">
                <button className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full">
                  <Settings className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full">
                  <FileText className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Demo Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-800">Scholarships Overview</h2>
          <div className="flex space-x-3">
            <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
              View All Scholarships
            </button>
            <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
              Add New Scholarship
            </button>
          </div>
        </div>
        
        <div className="p-4">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Program</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Students</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tableData.map((row) => (
                  <tr key={row.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{row.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{row.program}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{row.students}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        row.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-indigo-600 hover:text-indigo-900 mr-3">View</button>
                      <button className="text-gray-600 hover:text-gray-900">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScholarProgram;