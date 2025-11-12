import React, { useState } from 'react';
import { X, Download, Upload } from 'lucide-react';

const BulkAddModal = ({ isOpen, onClose, onAddBulk, loading }) => {
  const [formData, setFormData] = useState({
    prefix: 'man',
    startNumber: 1,
    endNumber: 10,
    password: 'e10adc3949ba59abbe56e057f20f883e',
    game: 'milkyway',
    mainID: 100,
    subID: 6
  });

  const [accounts, setAccounts] = useState([]);

  const generateAccounts = () => {
    const newAccounts = [];
    for (let i = formData.startNumber; i <= formData.endNumber; i++) {
      newAccounts.push({
        username: `${formData.prefix}${i}`,
        password: formData.password,
        game: formData.game,
        mainID: formData.mainID,
        subID: formData.subID
      });
    }
    setAccounts(newAccounts);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await onAddBulk(accounts);
    if (result.success) {
      setFormData({ 
        prefix: 'man', 
        startNumber: 1, 
        endNumber: 10, 
        password: 'e10adc3949ba59abbe56e057f20f883e', 
        game: 'milkyway',
        mainID: 100, 
        subID: 6 
      });
      setAccounts([]);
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
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-lg font-medium text-gray-900">Bulk Add Accounts</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prefix
              </label>
              <input
                type="text"
                name="prefix"
                value={formData.prefix}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Number
              </label>
              <input
                type="number"
                name="startNumber"
                value={formData.startNumber}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Number
              </label>
              <input
                type="number"
                name="endNumber"
                value={formData.endNumber}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            
            <div className="flex items-end">
              <button
                type="button"
                onClick={generateAccounts}
                className="btn-primary w-full"
              >
                Generate
              </button>
            </div>
          </div>

          {/* Updated Game Selection Field - Added Panda Master */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            </div>
          </div>

          {/* Game Information Display - Updated for Panda Master */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <h4 className="text-sm font-medium text-blue-800 mb-1">
              Bulk Account Generation - {formData.game === 'milkyway' ? 'Milky Way' : 
                                      formData.game === 'firekirin' ? 'Fire Kirin' : 
                                      'Panda Master'}
            </h4>
            <p className="text-xs text-blue-600">
              Will generate accounts from {formData.prefix}{formData.startNumber} to {formData.prefix}{formData.endNumber} 
              for {formData.game === 'milkyway' ? 'Milky Way' : 
                   formData.game === 'firekirin' ? 'Fire Kirin' : 
                   'Panda Master'} with the same password and settings.
            </p>
          </div>
          
          {accounts.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-gray-700">
                  Generated Accounts ({accounts.length})
                </h4>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  formData.game === 'milkyway' ? 'bg-purple-100 text-purple-800' :
                  formData.game === 'firekirin' ? 'bg-red-100 text-red-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {formData.game === 'milkyway' ? 'Milky Way' : 
                   formData.game === 'firekirin' ? 'Fire Kirin' : 
                   'Panda Master'}
                </span>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 max-h-40 overflow-y-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                  {accounts.map((account, index) => (
                    <div key={index} className="text-gray-600 flex items-center">
                      <span className="truncate">{account.username}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Account Summary */}
              <div className="mt-3 grid grid-cols-2 gap-4 text-xs text-gray-600">
                <div>
                  <span className="font-medium">Range:</span> {formData.prefix}{formData.startNumber} - {formData.prefix}{formData.endNumber}
                </div>
                <div>
                  <span className="font-medium">Total:</span> {accounts.length} accounts
                </div>
                <div>
                  <span className="font-medium">Game:</span> 
                  {formData.game === 'milkyway' ? ' Milky Way' : 
                   formData.game === 'firekirin' ? ' Fire Kirin' : 
                   ' Panda Master'}
                </div>
                <div>
                  <span className="font-medium">Password:</span> {formData.password ? 'Set' : 'Not set'}
                </div>
              </div>
            </div>
          )}
          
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
              disabled={loading || accounts.length === 0}
              className="btn-primary disabled:opacity-50"
            >
              {loading ? 'Adding...' : `Add ${accounts.length} Accounts to ${
                formData.game === 'milkyway' ? 'Milky Way' : 
                formData.game === 'firekirin' ? 'Fire Kirin' : 
                'Panda Master'
              }`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BulkAddModal;