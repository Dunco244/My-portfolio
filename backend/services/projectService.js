const supabase = require('../config/supabase');

class ProjectService {
  // Get all projects
  async getAllProjects(filters = {}) {
    try {
      let query = supabase
        .from('projects')
        .select('*')
        .order('order_index', { ascending: true });

      // Apply filters
      if (filters.category && filters.category !== 'All') {
        query = query.eq('category', filters.category);
      }

      if (filters.featured !== undefined) {
        query = query.eq('featured', filters.featured);
      }

      const { data, error } = await query;

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching projects:', error);
      return { success: false, error: error.message };
    }
  }

  // Get single project by ID
  async getProjectById(id) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching project:', error);
      return { success: false, error: error.message };
    }
  }

  // Create new project
  async createProject(projectData) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .insert([projectData])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error creating project:', error);
      return { success: false, error: error.message };
    }
  }

  // Update project
  async updateProject(id, projectData) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .update(projectData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error updating project:', error);
      return { success: false, error: error.message };
    }
  }

  // Delete project
  async deleteProject(id) {
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { success: true, message: 'Project deleted successfully' };
    } catch (error) {
      console.error('Error deleting project:', error);
      return { success: false, error: error.message };
    }
  }

  // Get featured projects
  async getFeaturedProjects(limit = 3) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('featured', true)
        .order('order_index', { ascending: true })
        .limit(limit);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching featured projects:', error);
      return { success: false, error: error.message };
    }
  }

  // Get project categories
  async getCategories() {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('category');

      if (error) throw error;
      
      // Extract unique categories
      const categories = ['All', ...new Set(data.map(p => p.category))];
      return { success: true, data: categories };
    } catch (error) {
      console.error('Error fetching categories:', error);
      return { success: false, error: error.message };
    }
  }
}

module.exports = new ProjectService();
