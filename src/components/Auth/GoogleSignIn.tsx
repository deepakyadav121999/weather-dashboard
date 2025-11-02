import React, { useEffect, useState } from 'react';
import { ExclamationTriangleIcon, InformationCircleIcon } from '@heroicons/react/24/outline';

interface User {
  name: string;
  email: string;
  picture: string;
}

const GoogleSignIn: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [showSetupInfo, setShowSetupInfo] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clientId = process.env.REACT_APP_GOOGLE_CLIENT_ID;
  const hasClientId = clientId && clientId.trim() !== '' && !clientId.includes('your_google');

  const handleCredentialResponse = React.useCallback((response: any) => {
    setLoading(true);
    setError(null);
    // Decode JWT token (basic implementation)
    try {
      const base64Url = response.credential.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      const userData = JSON.parse(jsonPayload);
      const userInfo: User = {
        name: userData.name,
        email: userData.email,
        picture: userData.picture,
      };
      setUser(userInfo);
      localStorage.setItem('googleUser', JSON.stringify(userInfo));
    } catch (error) {
      console.error('Error decoding token:', error);
      setError('Failed to sign in. Please try again.');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // Load user from localStorage on mount
    const savedUser = localStorage.getItem('googleUser');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('googleUser');
      }
    }

    // Don't load Google script if no client ID
    if (!hasClientId) {
      return;
    }

    // Check if script already exists
    if (document.querySelector('script[src="https://accounts.google.com/gsi/client"]')) {
      if (window.google) {
        try {
          window.google.accounts.id.initialize({
            client_id: clientId,
            callback: handleCredentialResponse,
          });
        } catch (error) {
          console.error('Error initializing Google Sign-In:', error);
          setError('Failed to initialize Google Sign-In');
        }
      }
      return;
    }

    // Load Google API script
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (window.google) {
        try {
          window.google.accounts.id.initialize({
            client_id: clientId,
            callback: handleCredentialResponse,
          });
        } catch (error) {
          console.error('Error initializing Google Sign-In:', error);
          setError('Failed to initialize Google Sign-In');
        }
      }
    };

    script.onerror = () => {
      setError('Failed to load Google Sign-In');
    };

    return () => {
      // Only remove if we added it
      const scriptElement = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
      if (scriptElement && scriptElement === script) {
        try {
          document.body.removeChild(script);
        } catch (e) {
          // Script may have already been removed
        }
      }
    };
  }, [handleCredentialResponse, hasClientId, clientId]);

  const handleSignIn = () => {
    if (!hasClientId) {
      setShowSetupInfo(true);
      return;
    }

    if (window.google) {
      try {
        window.google.accounts.id.prompt();
      } catch (error) {
        console.error('Error showing Google Sign-In prompt:', error);
        setError('Failed to show sign-in prompt');
      }
    } else {
      setError('Google Sign-In not loaded yet');
    }
  };

  const handleSignOut = () => {
    setUser(null);
    localStorage.removeItem('googleUser');
    if (window.google) {
      try {
        window.google.accounts.id.disableAutoSelect();
      } catch (error) {
        console.error('Error signing out:', error);
      }
    }
  };

  // Show setup instructions if no client ID
  if (!hasClientId && showSetupInfo) {
    return (
      <div className="relative">
        <div className="absolute right-0 top-12 w-96 bg-white rounded-lg shadow-xl border border-gray-200 p-6 z-50">
          <div className="flex items-start gap-3 mb-4">
            <InformationCircleIcon className="h-6 w-6 text-blue-600 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Setup Google Sign-In</h3>
              <p className="text-sm text-gray-600 mb-3">
                To enable Google Sign-In, you need to set up a Google OAuth Client ID:
              </p>
              <ol className="text-sm text-gray-600 space-y-2 list-decimal list-inside">
                <li>Go to <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google Cloud Console</a></li>
                <li>Create a new project or select existing one</li>
                <li>Enable "Google+ API"</li>
                <li>Go to Credentials → Create OAuth 2.0 Client ID</li>
                <li>Add authorized origin: <code className="bg-gray-100 px-1 rounded">http://localhost:3000</code></li>
                <li>Copy the Client ID</li>
                <li>Add to <code className="bg-gray-100 px-1 rounded">.env</code> file:
                  <pre className="bg-gray-100 p-2 rounded mt-1 text-xs overflow-x-auto">
REACT_APP_GOOGLE_CLIENT_ID=your_client_id_here
                  </pre>
                </li>
                <li>Restart the development server</li>
              </ol>
              <p className="text-xs text-gray-500 mt-3">
                <strong>Note:</strong> Google Sign-In is optional. The app works without it!
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowSetupInfo(false)}
            className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
          >
            Close
          </button>
        </div>
        <button
          onClick={() => setShowSetupInfo(false)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600" />
          <span className="text-sm font-medium text-gray-700">Setup Required</span>
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-gray-600">
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600"></div>
        <span className="text-sm">Signing in...</span>
      </div>
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <img
          src={user.picture}
          alt={user.name}
          className="w-8 h-8 rounded-full"
        />
        <div className="hidden md:block">
          <p className="text-sm font-medium text-gray-800">{user.name}</p>
          <p className="text-xs text-gray-600">{user.email}</p>
        </div>
        <button
          onClick={handleSignOut}
          className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Sign Out
        </button>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-2 text-red-600">
        <ExclamationTriangleIcon className="h-5 w-5" />
        <span className="text-sm">{error}</span>
      </div>
    );
  }

  // Show setup button if no client ID
  if (!hasClientId) {
    return (
      <button
        onClick={handleSignIn}
        className="flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors"
        title="Click to see setup instructions"
      >
        <InformationCircleIcon className="h-5 w-5 text-gray-600" />
        <span className="text-sm font-medium text-gray-700">Setup Google Sign-In</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleSignIn}
      className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
      <span className="text-sm font-medium text-gray-700">Sign in with Google</span>
    </button>
  );
};

declare global {
  interface Window {
    google: any;
  }
}

export default GoogleSignIn;
