import React, { useState } from 'react';
import { X } from 'lucide-react';

const AddAccountModal = ({ isOpen, onClose, onAdd, loading }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    game: 'milkyway', // Default game
    mainID: 100,
    subID: 6
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await onAdd(formData);
    if (result.success) {
      setFormData({ 
        username: '', 
        password: '', 
        game: 'milkyway', 
        mainID: 100, 
        subID: 6 
      });
      onClose();
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-lg font-medium text-gray-900">Add Account</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="input-field"
              placeholder="Enter username"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password (MD5)
            </label>
            <input
              type="text"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="input-field"
              placeholder="Enter MD5 password"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Password will be automatically converted to MD5 if not already in MD5 format
            </p>
          </div>

          {/* Updated Game Selection Field - Added Panda Master */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Game
            </label>
            <select
              name="game"
              value={formData.game}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="milkyway">Milky Way</option>
              <option value="firekirin">Fire Kirin</option>
              <option value="pandamaster">Panda Master</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Select the game this account belongs to
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Main ID
              </label>
              <input
                type="number"
                name="mainID"
                value={formData.mainID}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sub ID
              </label>
              <input
                type="number"
                name="subID"
                value={formData.subID}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
          </div>

          {/* Updated Game Information Display - Added Panda Master */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <h4 className="text-sm font-medium text-blue-800 mb-1">
              Game Information
            </h4>
            <p className="text-xs text-blue-600">
              {formData.game === 'milkyway' && 'Milky Way: Daily wheel spin rewards'}
              {formData.game === 'firekirin' && 'Fire Kirin: Daily wheel spin rewards'}  
              {formData.game === 'pandamaster' && 'Panda Master: Daily wheel spin rewards'}
            </p>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAccountModal;