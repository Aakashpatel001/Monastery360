import '../styles/globals.css';
import 'leaflet/dist/leaflet.css';
import { ApolloProvider } from '@apollo/client';
import client from '../lib/apolloClient';
import InstallPrompt from '../components/InstallPrompt';
import '../lib/i18n'; // Initialize i18next (multilingual support)

function MyApp({ Component, pageProps }) {
    return (
        <ApolloProvider client={client}>
            <Component {...pageProps} />
            <InstallPrompt />
        </ApolloProvider>
    );
}

export default MyApp;
