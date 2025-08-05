import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded shadow">
        <h1 className="text-xl font-semibold mb-6 text-center">Login</h1>
        <LoginForm />
      </div>
    </main>
  );
}
