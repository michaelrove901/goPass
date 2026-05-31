import { useState } from 'react';

export function useAsyncAction(asyncFn) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function execute(...args) {
    setLoading(true);
    setError('');

    try {
      return await asyncFn(...args);
    } catch (err) {
      setError(err.message || 'Unexpected error');
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return {
    execute,
    loading,
    error,
  };
}

