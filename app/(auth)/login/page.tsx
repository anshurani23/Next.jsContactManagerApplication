import LoginForm from '@/app/_components/LoginForm';
import Link from 'next/link';
import React from 'react';


const LoginPage = () => {
    return (
        <div className="max-w-md mx-auto bg-white p-8 rounded shadow">
            <h1 className="text-2xl font-bold mb-4">Login</h1>
            <LoginForm />
            <p className='mt-4 text-center'>Do not have an account? Register now.<Link href="/register" className = "text-blue-600 hover:underline">Register</Link></p>
        </div>
    );
};
export default LoginPage;



//Server components are rendered on the server by default. To use a client component, add the "use client" directive at the top of the file.
//Server components can fetch data directly from the server, while client components can use state and effects.
//Server actions are the functionality that allows server components to modify data on the server.
//They can be called from client components to perform server-side operations.

