// Simulate API endpoint for dashboard stats
export async function GET(request) {
  try {
    // In a real application, this would fetch from a database or other data source
    // For this example, we're returning mock data
    
    const stats = {
      totalWorkflows: 24,
      activeWorkflows: 5,
      completedWorkflows: 19,
      avgProcessingTime: 12.4
    };

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));

    return Response.json({
      success: true,
      data: stats
    });
  } catch (error) {
    return Response.json({
      success: false,
      error: 'Failed to fetch dashboard statistics'
    }, { status: 500 });
  }
}