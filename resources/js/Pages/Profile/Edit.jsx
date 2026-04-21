import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="font-bold text-2xl text-white tracking-tight flex items-center gap-3">
                        <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Identity Sanctuary
                    </h2>
                    <p className="text-[#D4AF37]/60 text-xs font-bold uppercase tracking-[0.2em] mt-1 pl-11">Manage Your Essence within the Palace</p>
                </div>
            }
        >
            <Head title="Profile" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl space-y-8 sm:px-6 lg:px-8">
                    <div className="card p-4 sm:p-8 border-white/5 bg-white/5 backdrop-blur-md">
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="max-w-xl"
                        />
                    </div>
    
                    <div className="card p-4 sm:p-8 border-white/5 bg-white/5 backdrop-blur-md">
                        <UpdatePasswordForm className="max-w-xl" />
                    </div>
    
                    <div className="card p-4 sm:p-8 border-white/5 bg-red-500/5 border-red-500/10 backdrop-blur-md">
                        <DeleteUserForm className="max-w-xl" />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
