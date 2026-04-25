import React from 'react';
import { useQuery, gql } from '@apollo/client';

const TEST_QUERY = gql`
  query GetHotels {
    hotels {
      id
      name
    }
  }
`;

export default function TestTravel() {
    const { data, loading, error } = useQuery(TEST_QUERY);

    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold mb-4">Travel Data Debugger</h1>

            <div className="mb-4">
                <strong>Endpoint:</strong> {process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || 'http://localhost:4000/graphql'}
            </div>

            {loading && <p>Loading...</p>}

            {error && (
                <div className="bg-red-100 p-4 border border-red-400 rounded">
                    <h3 className="font-bold text-red-700">Error Occurred:</h3>
                    <p><strong>Message:</strong> {error.message}</p>
                    <pre className="mt-2 text-xs overflow-auto">
                        {JSON.stringify(error, null, 2)}
                    </pre>
                    {error.networkError && (
                        <div className="mt-2">
                            <strong>Network Error:</strong>
                            <pre>{JSON.stringify(error.networkError, null, 2)}</pre>
                        </div>
                    )}
                </div>
            )}

            {data && (
                <div className="bg-green-100 p-4 border border-green-400 rounded">
                    <h3 className="font-bold text-green-700">Success!</h3>
                    <p>Found {data.hotels?.length} hotels.</p>
                    <pre className="mt-2 text-xs overflow-auto">
                        {JSON.stringify(data, null, 2)}
                    </pre>
                </div>
            )}
        </div>
    );
}
