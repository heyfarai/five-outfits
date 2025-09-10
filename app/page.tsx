import EmailForm from '../components/EmailForm';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 bg-white">
      <div className="text-center space-y-4 max-w-2xl">
        <h1 className="text-6xl font-bold text-black animate-fade-in">5 Out Fits.</h1>
        <h2 className="text-4xl font-light text-gray-500 animate-fade-in delay-200">For Hoopers.</h2>
        <h2 className="text-4xl font-light text-gray-500 mb-8 animate-fade-in delay-400">By Hoopers.</h2>
        
        <p className="text-2xl text-black mb-12 animate-fade-in delay-600">Dropping soon.</p>
        
        <EmailForm />
      </div>
      
      <footer className="fixed bottom-8 left-8">
        <p className="text-gray-600">© 2025 · Adrian . Tasimba</p>
      </footer>
    </main>
  );
}
