import { useState, useEffect } from 'react';
import apiClient from '../api/axiosClient';

function DashboardPage() {
  const [accounts, setAccounts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [accountType, setAccountType] = useState('SAVINGS');
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState('');

  async function fetchAccounts() {
      try {
        const response = await apiClient.get('/api/accounts');
        setAccounts(response.data);
      } catch (err) {
        setError('Failed to load accounts.');
      } finally {
        setIsLoading(false);
      }
  }

  useEffect(() => {
    fetchAccounts();
  }, []);


  async function handleCreateAccount(e) {
    e.preventDefault();
    setCreateError('');
    setIsCreating(true);

    try {
      await apiClient.post('/api/accounts', { accountType });
      await fetchAccounts(); // re-fetch so the new account appears immediately
    } catch (err) {
      setCreateError('Failed to create account. Please try again.');
    } finally {
      setIsCreating(false);
    }
  }


  if (isLoading) return <p>Loading accounts...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h2>Your Accounts</h2>

      {accounts.length === 0 && <p>You don't have any accounts yet.</p>}

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {accounts.map((account) => (
          <div
            key={account.id}
            style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', minWidth: '220px' }}
          >
            <p><strong>{account.accountType}</strong></p>
            <p>Account #: {account.accountNumber}</p>
            <p style={{ fontSize: '1.5rem' }}>₹{account.balance}</p>
            <p>Status: {account.status}</p>
          </div>
        ))}
      </div>

      <h3>Open a New Account</h3>
      <form onSubmit={handleCreateAccount} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <select value={accountType} onChange={(e) => setAccountType(e.target.value)}>
          <option value="SAVINGS">Savings</option>
          <option value="CURRENT">Current</option>
        </select>
        <button type="submit" disabled={isCreating}>
          {isCreating ? 'Creating...' : 'Create Account'}
        </button>
      </form>
      {createError && <p style={{ color: 'red' }}>{createError}</p>}
    </div>
    
  );
}

export default DashboardPage;