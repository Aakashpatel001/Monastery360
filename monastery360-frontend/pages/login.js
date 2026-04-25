import Head from 'next/head';
import Auth from '../components/Auth';

export default function LoginPage() {
    return (
        <>
            <Head>
                <title>Login & Signup | Monastery360</title>
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            </Head>
            <Auth />
        </>
    );
}
