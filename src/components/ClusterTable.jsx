import { useState, useEffect, useRef } from 'react';
import { Download, Upload, ChevronUp, ChevronDown, ArrowLeft, Search } from 'lucide-react';
import * as XLSX from 'xlsx';

const ClusterTable = ({ cluster, onBack }) => {
  const [gradeFilter, setGradeFilter] = useState('10th');
  const [schoolFilter, setSchoolFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'studentName', direction: 'asc' });
  const [horizontalScroll, setHorizontalScroll] = useState(0);
  const tableRef = useRef(null);

  // Filter students by grade, school, and search query
  const filteredStudents = cluster.schools?.flatMap(school => {
    if (schoolFilter !== 'all' && school.name !== schoolFilter) return [];
    
    return school.grades?.[gradeFilter]?.map(student => ({
      ...student,
      schoolName: school.name
    })) || [];
  }).filter(student => {
    if (!searchQuery) return true;
    return student.studentName.toLowerCase().includes(searchQuery.toLowerCase());
  }) || [];

  // Apply sorting
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  // Sort handler
  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Check if a column should be sortable
  const isSortableColumn = (column) => {
    return column.key === 'studentName' || 
           column.key === 'gender' || 
           (column.subColumns && column.subColumns.some(subCol => 
             subCol.key.includes('_8th') || 
             subCol.key.includes('_9th') || 
             subCol.key.includes('_10th')
           ));
  };

  // School filter options
  const schoolOptions = cluster.schools 
    ? ['all', ...cluster.schools.map(school => school.name)]
    : ['all'];

  // Table columns configuration
  const getColumns = () => {
    const baseColumns = [
      { 
        key: 'serialNumber', 
        label: 'S/No', 
        width: 80, 
        frozen: true, 
        bgColor: 'bg-blue-50',
        headerClass: 'border-r border-gray-300'
      },
      { 
        key: 'studentName', 
        label: 'Name', 
        width: 200, 
        frozen: true, 
        bgColor: 'bg-blue-50',
        headerClass: 'border-r border-gray-300',
        sortable: true
      },
      { 
        key: 'schoolName', 
        label: 'School Name', 
        width: 200, 
        bgColor: 'bg-blue-50',
        headerClass: 'border-r border-gray-300'
      },
      { 
        key: 'gender', 
        label: 'Gender', 
        width: 120, 
        bgColor: 'bg-blue-50',
        headerClass: 'border-r border-gray-300',
        sortable: true
      },
      { 
        key: 'parentGuardian', 
        label: 'Parent/Guardian', 
        width: 200, 
        bgColor: 'bg-blue-50',
        headerClass: 'border-r border-gray-300'
      },
      { 
        key: 'occupation', 
        label: 'Occupation', 
        width: 150, 
        bgColor: 'bg-blue-50',
        headerClass: 'border-r border-gray-300'
      },
      { 
        key: 'contact', 
        label: 'Contact', 
        width: 150, 
        bgColor: 'bg-blue-50',
        headerClass: 'border-r border-gray-300'
      }
    ];

    if (gradeFilter === '9th') {
      return [
        ...baseColumns,
        { 
          key: '8thFinal', 
          label: '8th Final Exam Marks', 
          width: 800,
          isExam: true,
          bgColor: 'bg-purple-50',
          headerClass: 'border-x-2 border-gray-400',
          cellClass: 'border-x-2 border-gray-400',
          subColumns: [
            { key: 'kan_8thF', label: 'KANNADA(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'eng_8thF', label: 'ENGLISH(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'hin_8thF', label: 'HINDI(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'maths_8thF', label: 'MATHS(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'sci_8thF', label: 'SCIENCE(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'soc_8thF', label: 'SOCIAL(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'total_8thF', label: 'TOTAL(600)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'percentage_8thF', label: 'PERCENTAGE', width: 100, cellClass: 'border-r border-gray-300', sortable: true }
          ]
        },
        { 
          key: '9thMidTerm', 
          label: '9th Mid-Term Marks', 
          width: 700,
          isExam: true,
          bgColor: 'bg-green-50',
          headerClass: 'border-x-2 border-gray-400',
          cellClass: 'border-x-2 border-gray-400',
          subColumns: [
            { key: 'kan_9thM', label: 'KANNADA(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'eng_9thM', label: 'ENGLISH(80)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'hin_9thM', label: 'HINDI(80)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'maths_9thM', label: 'MATHS(80)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'sci_9thM', label: 'SCIENCE(80)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'soc_9thM', label: 'SOCIAL(80)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'total_9thM', label: 'TOTAL(500)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'percentage_9thM', label: 'PERCENTAGE', width: 100, cellClass: 'border-r border-gray-300', sortable: true }
          ]
        },
        { 
          key: '9thFinal', 
          label: '9th Final Exam Marks', 
          width: 800,
          isExam: true,
          bgColor: 'bg-yellow-50',
          headerClass: 'border-x-2 border-gray-400',
          cellClass: 'border-x-2 border-gray-400',
          subColumns: [
            { key: 'kan_9thF', label: 'KANNADA(125)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'eng_9thF', label: 'ENGLISH(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'hin_9thF', label: 'HINDI(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'maths_9thF', label: 'MATHS(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'sci_9thF', label: 'SCIENCE(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'soc_9thF', label: 'SOCIAL(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'total_9thF', label: 'TOTAL(625)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'percentage_9thF', label: 'PERCENTAGE', width: 100, cellClass: 'border-r border-gray-300', sortable: true }
          ]
        }
      ];
    } else {
      return [
        ...baseColumns,
        { 
          key: '9thFinal', 
          label: '9th Final Exam Marks', 
          width: 800,
          isExam: true,
          bgColor: 'bg-purple-50',
          headerClass: 'border-x-2 border-gray-400',
          cellClass: 'border-x-2 border-gray-400',
          subColumns: [
            { key: 'kan_9thF', label: 'KANNADA(125)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'eng_9thF', label: 'ENGLISH(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'hin_9thF', label: 'HINDI(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'maths_9thF', label: 'MATHS(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'sci_9thF', label: 'SCIENCE(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'soc_9thF', label: 'SOCIAL(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'total_9thF', label: 'TOTAL(625)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'percentage_9thF', label: 'PERCENTAGE', width: 100, cellClass: 'border-r border-gray-300', sortable: true }
          ]
        },
        { 
          key: '10thMidTerm', 
          label: '10th Mid-Term Marks', 
          width: 800,
          isExam: true,
          bgColor: 'bg-green-50',
          headerClass: 'border-x-2 border-gray-400',
          cellClass: 'border-x-2 border-gray-400',
          subColumns: [
            { key: 'kan_10thM', label: 'KANNADA(125)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'eng_10thM', label: 'ENGLISH(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'hin_10thM', label: 'HINDI(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'maths_10thM', label: 'MATHS(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'sci_10thM', label: 'SCIENCE(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'soc_10thM', label: 'SOCIAL(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'total_10thM', label: 'TOTAL(625)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'percentage_10thM', label: 'PERCENTAGE', width: 100, cellClass: 'border-r border-gray-300', sortable: true }
          ]
        },
        { 
          key: '10thFinal', 
          label: '10th Final Exam Marks', 
          width: 900,
          isExam: true,
          bgColor: 'bg-yellow-50',
          headerClass: 'border-x-2 border-gray-400',
          cellClass: 'border-x-2 border-gray-400',
          subColumns: [
            { key: 'kan_10thF', label: 'KANNADA(125)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'eng_10thF', label: 'ENGLISH(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'hin_10thF', label: 'HINDI(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'maths_10thF', label: 'MATHS(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'sci_10thF', label: 'SCIENCE(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'soc_10thF', label: 'SOCIAL(100)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'total_10thF', label: 'TOTAL(625)', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'percentage_10thF', label: 'PERCENTAGE', width: 100, cellClass: 'border-r border-gray-300', sortable: true },
            { key: 'result_10thF', label: 'RESULT', width: 120, cellClass: 'border-r border-gray-300' }
          ]
        }
      ];
    }
  };

  const columns = getColumns();

  // Handle horizontal scroll
  useEffect(() => {
    if (tableRef.current) {
      tableRef.current.scrollLeft = horizontalScroll;
    }
  }, [horizontalScroll]);

  const handleScroll = (e) => {
    setHorizontalScroll(e.target.scrollLeft);
  };

  // Export to Excel
  const exportToExcel = () => {
    const dataToExport = sortedStudents.map(student => {
      const exportStudent = {
        'S/No': student.serialNumber,
        'Name': student.studentName,
        'School Name': student.schoolName,
        'Gender': student.gender,
        'Parent/Guardian': student.parentGuardian,
        'Occupation': student.occupation,
        'Contact': student.contact
      };

      if (gradeFilter === '9th') {
        exportStudent['8th Kannada'] = student.kan_8thF;
        exportStudent['8th English'] = student.eng_8thF;
        // Add all other subjects...
      } else {
        exportStudent['9th Kannada'] = student.kan_9thF;
        exportStudent['9th English'] = student.eng_9thF;
        // Add all other subjects...
      }

      return exportStudent;
    });

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Student Data');
    XLSX.writeFile(workbook, `${cluster.name}_${gradeFilter}_Students.xlsx`);
  };

  // Import from Excel
  const importFromExcel = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);
      
      console.log('Imported data:', jsonData);
      alert(`${jsonData.length} records imported successfully!`);
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Header with back button */}
      <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
        <button 
          onClick={onBack}
          className="flex items-center text-indigo-600 hover:text-indigo-800"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Clusters
        </button>
        <h2 className="text-xl font-semibold text-gray-800">
          {cluster.name} - Student Data ({gradeFilter} Grade)
        </h2>
        <div className="w-24"></div>
      </div>

      {/* Filters and actions */}
      <div className="p-4 border-b border-gray-200 grid grid-cols-1 md:grid-cols-4 gap-4 bg-gray-50">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Grade Filter</label>
          <select
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="9th">9th Grade</option>
            <option value="10th">10th Grade</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">School Filter</label>
          <select
            value={schoolFilter}
            onChange={(e) => setSchoolFilter(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
          >
            {schoolOptions.map(school => (
              <option key={school} value={school}>
                {school === 'all' ? 'All Schools' : school}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Search Student</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="flex items-end space-x-2">
          <label className="flex-1">
            <span className="sr-only">Import Data</span>
            <div className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">
              <Upload className="h-4 w-4 mr-2" />
              <span>Import</span>
              <input 
                type="file" 
                accept=".xlsx, .xls" 
                onChange={importFromExcel}
                className="hidden"
              />
            </div>
          </label>
          <button 
            onClick={exportToExcel}
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center"
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Table container with scroll controls */}
      <div className="relative">
        {/* Horizontal scroll controls */}
        <div className="absolute top-2 right-2 flex space-x-2 z-10">
          <button 
            onClick={() => setHorizontalScroll(prev => Math.max(0, prev - 300))}
            className="p-1 bg-gray-200 rounded-full hover:bg-gray-300"
            disabled={horizontalScroll === 0}
          >
            ←
          </button>
          <button 
            onClick={() => setHorizontalScroll(prev => prev + 300)}
            className="p-1 bg-gray-200 rounded-full hover:bg-gray-300"
          >
            →
          </button>
        </div>

        {/* Table with horizontal scrolling */}
        <div 
          ref={tableRef}
          onScroll={handleScroll}
          className="overflow-x-auto max-h-[calc(100vh-250px)]"
        >
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              {/* Main header row */}
              <tr>
                {columns.map((column) => {
                  if (column.subColumns) {
                    return (
                      <th
                        key={column.key}
                        colSpan={column.subColumns.length}
                        className={`px-6 py-3 text-center text-xs font-medium text-gray-700 uppercase tracking-wider border-b border-gray-300 ${column.bgColor} ${column.headerClass}`}
                      >
                        {column.label}
                      </th>
                    );
                  }
                  return (
                    <th
                      key={column.key}
                      rowSpan={2}
                      scope="col"
                      className={`px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b border-gray-300 ${
                        column.frozen ? 'sticky left-0 z-20' : ''
                      } ${column.bgColor} ${column.headerClass}`}
                      style={{ width: column.width }}
                    >
                      <div 
                        className={`flex items-center ${
                          column.sortable ? 'cursor-pointer hover:text-gray-900' : ''
                        }`}
                        onClick={() => column.sortable && requestSort(column.key)}
                      >
                        {column.label}
                        {column.sortable && sortConfig.key === column.key && (
                          sortConfig.direction === 'asc' ? 
                            <ChevronUp className="ml-1 h-4 w-4" /> : 
                            <ChevronDown className="ml-1 h-4 w-4" />
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
              
              {/* Sub-header row for exam columns */}
              <tr>
                {columns.flatMap(column => {
                  if (column.subColumns) {
                    return column.subColumns.map(subCol => (
                      <th
                        key={`${column.key}-${subCol.key}`}
                        className={`px-3 py-2 text-xs font-medium text-gray-700 uppercase tracking-wider border-b border-gray-300 ${column.bgColor} ${subCol.cellClass}`}
                        style={{ width: subCol.width }}
                      >
                        <div 
                          className={`flex items-center justify-center ${
                            subCol.sortable ? 'cursor-pointer hover:text-gray-900' : ''
                          }`}
                          onClick={() => subCol.sortable && requestSort(subCol.key)}
                        >
                          {subCol.label}
                          {subCol.sortable && sortConfig.key === subCol.key && (
                            sortConfig.direction === 'asc' ? 
                              <ChevronUp className="ml-1 h-4 w-4" /> : 
                              <ChevronDown className="ml-1 h-4 w-4" />
                          )}
                        </div>
                      </th>
                    ));
                  }
                  return null;
                })}
              </tr>
            </thead>
            
            <tbody className="bg-white divide-y divide-gray-200">
              {sortedStudents.length > 0 ? (
                sortedStudents.map((student) => (
                  <tr key={student.studentId} className="hover:bg-gray-50">
                    {columns.flatMap(column => {
                      if (column.subColumns) {
                        return column.subColumns.map(subCol => (
                          <td
                            key={`${student.studentId}-${subCol.key}`}
                            className={`px-3 py-4 whitespace-nowrap text-sm text-gray-900 text-center ${
                              column.bgColor === 'bg-purple-50' ? 'bg-purple-50/50' : 
                              column.bgColor === 'bg-green-50' ? 'bg-green-50/50' :
                              column.bgColor === 'bg-yellow-50' ? 'bg-yellow-50/50' : ''
                            } ${column.cellClass} ${subCol.cellClass}`}
                          >
                            {student[subCol.key] || '-'}
                          </td>
                        ));
                      }
                      return (
                        <td
                          key={`${student.studentId}-${column.key}`}
                          className={`px-6 py-4 whitespace-nowrap text-sm ${
                            column.key === 'studentName' ? 'font-medium text-gray-900' : 'text-gray-600'
                          } ${column.frozen ? 'sticky left-0 z-10' : ''} ${column.bgColor} ${column.headerClass}`}
                        >
                          {student[column.key]}
                        </td>
                      );
                    })}
                  </tr>
                ))
              ) : (
                <tr>
                  <td 
                    colSpan={columns.reduce((total, col) => total + (col.subColumns?.length || 1), 0)} 
                    className="py-4 text-center text-gray-500"
                  >
                    No students found matching the current filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Status bar */}
      <div className="p-3 border-t border-gray-200 bg-gray-50 text-xs text-gray-500 flex justify-between">
        <span>Showing {sortedStudents.length} students</span>
        <span>Grade: {gradeFilter} | School: {schoolFilter === 'all' ? 'All' : schoolFilter} | Medium: {cluster.medium}</span>
      </div>
    </div>
  );
};

export default ClusterTable;