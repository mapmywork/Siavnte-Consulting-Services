import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import JobCard from './JobCard';
import { jobsData } from '../../data/jobs';
import Button from '../common/Button';

const JobBoard = ({ featuredOnly = false }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const displayJobs = featuredOnly ? jobsData.slice(0, 3) : jobsData;

  // Simple filter logic for demonstration
  const filteredJobs = displayJobs.filter(job => 
    job.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-20 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Current Job Opportunities" 
          subtitle="Discover your next career move. We partner with top companies to bring you the best roles in the industry."
          badge="Careers"
        />

        {!featuredOnly && (
          <div className="max-w-3xl mx-auto mt-10 mb-12">
            <div className="flex flex-col md:flex-row gap-4 bg-white p-2 rounded-2xl shadow-md border border-gray-100">
              <div className="relative flex-grow flex items-center pl-4">
                <Search className="w-5 h-5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search by job role or department..." 
                  className="w-full pl-3 pr-4 py-3 outline-none bg-transparent text-navy"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="hidden md:flex items-center px-4 py-3 text-gray-600 hover:text-royal transition-colors border-l border-gray-100">
                <Filter className="w-4 h-4 mr-2" /> Filters
              </button>
              <Button variant="primary" className="w-full md:w-auto rounded-xl">
                Search Jobs
              </Button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job, index) => (
              <JobCard key={job.id} job={job} index={index} />
            ))
          ) : (
            <div className="col-span-full text-center py-10 text-gray-500">
              No jobs found matching your search. Try different keywords.
            </div>
          )}
        </div>

        {featuredOnly && (
          <div className="mt-16 text-center">
            <Button to="/careers" variant="outline" size="lg">
              View All Openings
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default JobBoard;
