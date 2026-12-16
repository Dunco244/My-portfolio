const supabase = require('../config/supabase');

class ContactService {
  // Save contact message
  async saveMessage(messageData) {
    try {
      const { data, error } = await supabase
        .from('contact_messages')
        .insert([{
          name: messageData.name,
          email: messageData.email,
          subject: messageData.subject,
          message: messageData.message,
          ip_address: messageData.ip_address || null,
          user_agent: messageData.user_agent || null,
        }])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error saving contact message:', error);
      return { success: false, error: error.message };
    }
  }

  // Get all messages
  async getAllMessages(filters = {}) {
    try {
      let query = supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });

      // Filter by read status
      if (filters.read !== undefined) {
        query = query.eq('read', filters.read);
      }

      // Filter by replied status
      if (filters.replied !== undefined) {
        query = query.eq('replied', filters.replied);
      }

      const { data, error } = await query;

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching messages:', error);
      return { success: false, error: error.message };
    }
  }

  // Get single message
  async getMessageById(id) {
    try {
      const { data, error } = await supabase
        .from('contact_messages')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching message:', error);
      return { success: false, error: error.message };
    }
  }

  // Mark message as read
  async markAsRead(id) {
    try {
      const { data, error } = await supabase
        .from('contact_messages')
        .update({ read: true })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error marking message as read:', error);
      return { success: false, error: error.message };
    }
  }

  // Mark message as replied
  async markAsReplied(id) {
    try {
      const { data, error } = await supabase
        .from('contact_messages')
        .update({ replied: true })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error marking message as replied:', error);
      return { success: false, error: error.message };
    }
  }

  // Delete message
  async deleteMessage(id) {
    try {
      const { error } = await supabase
        .from('contact_messages')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { success: true, message: 'Message deleted successfully' };
    } catch (error) {
      console.error('Error deleting message:', error);
      return { success: false, error: error.message };
    }
  }

  // Get message statistics
  async getStatistics() {
    try {
      const { data: allMessages, error: allError } = await supabase
        .from('contact_messages')
        .select('id, read, replied');

      if (allError) throw allError;

      const stats = {
        total: allMessages.length,
        unread: allMessages.filter(m => !m.read).length,
        read: allMessages.filter(m => m.read).length,
        replied: allMessages.filter(m => m.replied).length,
        pending: allMessages.filter(m => !m.replied).length,
      };

      return { success: true, data: stats };
    } catch (error) {
      console.error('Error fetching statistics:', error);
      return { success: false, error: error.message };
    }
  }
}

module.exports = new ContactService();
