'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
    const [user, setUser] = useState<{ firstName: string; lastName: string; email: string } | null>(null);
    const router = useRouter();

    useEffect(() => {
        // Check for user in localStorage
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            router.push('/login');
            return;
        }
        try {
            setUser(JSON.parse(storedUser));
        } catch (e) {
            console.error('Failed to parse user data');
            router.push('/login');
        }
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        router.push('/login');
    };

    if (!user) {
        return null; // Or a loading spinner
    }

    const initials = `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase();
    const fullName = `${user.firstName} ${user.lastName}`;

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100">
            {/* Navigation Bar */}
            <nav className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-2">
                            <Shield className="w-8 h-8 text-indigo-500" />
                            <span className="text-xl font-bold bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                                GateKeep
                            </span>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3 pl-6 border-l border-zinc-800">
                                <div className="text-right hidden sm:block">
                                    <p className="text-sm font-medium text-zinc-200">{fullName}</p>
                                    <p className="text-xs text-zinc-500">{user.email}</p>
                                </div>
                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold shadow-lg shadow-indigo-500/20 ring-2 ring-zinc-900">
                                    {initials}
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2 text-zinc-400 hover:text-white transition-colors rounded-full hover:bg-zinc-800"
                                title="Sign out"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <h1 className="text-4xl font-bold mb-4">
                        Welcome back, <span className="text-indigo-400">{user.firstName}</span>
                    </h1>
                    <p className="text-zinc-400 text-lg max-w-2xl mb-12">
                        This is your personal dashboard. Manage your access, view secure resources, and track your activity all in one place.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Dashboard Cards */}
                        {['Activity Log', 'Security Settings', 'Access Control'].map((item, i) => (
                            <div
                                key={item}
                                className="group p-6 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-indigo-500/50 hover:bg-zinc-900/80 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 cursor-pointer"
                                style={{ animationDelay: `${i * 100}ms` }}
                            >
                                <div className="h-12 w-12 bg-zinc-800 rounded-lg mb-4 flex items-center justify-center group-hover:bg-indigo-500/10 group-hover:text-indigo-400 transition-colors">
                                    <Shield className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{item}</h3>
                                <p className="text-zinc-400 text-sm">
                                    Manage and monitor your {item.toLowerCase()} details and preferences.
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
