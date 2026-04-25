import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Offline() {
    return (
        <div className="min-h-screen bg-[var(--light)] text-gray-800 font-sans flex flex-col">
            <Head>
                <title>Offline | Monastery360</title>
            </Head>

            <Navbar />

            <main className="flex-grow flex items-center justify-center p-4">
                <div className="max-w-md w-full text-center bg-white p-8 rounded-2xl shadow-xl">
                    <div className="mb-6 bg-yellow-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto">
                        <i className="fas fa-wifi-slash text-4xl text-yellow-600"></i>
                    </div>

                    <h1 className="text-3xl font-bold mb-2 text-[var(--primary)]">No Internet Connection</h1>
                    <p className="text-gray-600 mb-8">
                        It looks like you're offline. Don't worry, you can still explore the monasteries you've visited before!
                    </p>

                    <div className="space-y-3">
                        <Link href="/" className="btn w-full block bg-[var(--primary)] text-white hover:bg-opacity-90">
                            Go to Home (Offline Mode)
                        </Link>
                        <button
                            onClick={() => window.location.reload()}
                            className="btn w-full block border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--light)]"
                        >
                            Retry Connection
                        </button>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
