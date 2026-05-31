import React, { useEffect, useState } from 'react';
import api from '../api';

const Home = ({ user }) => {
  const [dbStatus, setDbStatus] = useState({
    checking: true,
    status: 'unknown',
    connection: 'WAITING',
  });

  useEffect(() => {
    api.get('/db-status')
      .then((res) =>
        setDbStatus({
          checking: false,
          status: res.data.status,
          connection: res.data.connection,
        })
      )
      .catch(() =>
        setDbStatus({
          checking: false,
          status: 'disconnected',
          connection: 'FAILED',
        })
      );
  }, []);

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 text-center">

        <h1 className="text-4xl font-bold text-purple-700 mb-4">
          Welcome, {user ? user.username : 'Administrator'}
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          Enterprise Payroll Management System (EPMS)
        </p>

        <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-purple-700 mb-4">
            Database Status
          </h3>

          {dbStatus.checking ? (
            <div>
              <div className="animate-spin rounded-full h-10 w-10 border-b-4 border-purple-600 mx-auto mb-3"></div>
              <p className="text-gray-500">
                Pinging handshake layer...
              </p>
            </div>
          ) : (
            <div>
              <p className="text-lg">
                Status:
                <span
                  className={`ml-2 font-bold ${
                    dbStatus.status === 'connected'
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {dbStatus.connection}
                </span>
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Home;