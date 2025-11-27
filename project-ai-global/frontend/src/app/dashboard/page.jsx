'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, getProfile } from '../lib/auth';
import LangGraphStats from './charts/LangGraphStats';
import N8NStats from './charts/N8NStats';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalWorkflows: 0,
    activeWorkflows: 0,
    completedWorkflows: 0,
    avgProcessingTime: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAuthed, setIsAuthed] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkAuthAndLoadData = async () => {
      const authenticated = isAuthenticated();
      
      if (!authenticated) {
        router.push('/login');
        return;
      }
      
      setIsAuthed(true);
      
      try {
        setLoading(true);

        // In a real app, this would fetch from the authenticated API endpoint
        // For now, we'll keep the mock data but in a real implementation this would be:
        // const response = await fetch('/api/dashboard/stats', {
        //   headers: {
        //     'Authorization': `Bearer ${getAccessToken()}`
        //   }
        // });
        // const result = await response.json();
        
        // Mock API call with a delay to simulate network request
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Mock data
        const mockData = {
          success: true,
          data: {
            totalWorkflows: 24,
            activeWorkflows: 5,
            completedWorkflows: 19,
            avgProcessingTime: 12.4
          }
        };

        if (mockData.success) {
          setStats(mockData.data);
          setError(null);
        } else {
          setError(mockData.error || 'Failed to load dashboard statistics');
        }
      } catch (err) {
        setError('Failed to load dashboard statistics');
        console.error('Error fetching dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    };

    checkAuthAndLoadData();
  }, [router]);

  if (!isAuthed) {
    return null; // Redirect happens in useEffect
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900">Total Workflows</h3>
            <p className="mt-2 text-3xl font-semibold text-blue-600">{stats.totalWorkflows}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900">Active Workflows</h3>
            <p className="mt-2 text-3xl font-semibold text-blue-600">{stats.activeWorkflows}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900">Completed Workflows</h3>
            <p className="mt-2 text-3xl font-semibold text-blue-600">{stats.completedWorkflows}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900">Avg. Processing Time (s)</h3>
            <p className="mt-2 text-3xl font-semibold text-blue-600">{stats.avgProcessingTime}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">LangGraph Statistics</h2>
            <LangGraphStats />
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">n8n Statistics</h2>
            <N8NStats />
          </div>
        </div>
      </div>
    </div>
  );
}