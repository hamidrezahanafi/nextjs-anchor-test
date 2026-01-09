import Link from "next/link";

export default function Page2() {
  return (
    <div className="min-h-screen p-8 bg-purple-50">
      <h1 className="text-4xl font-bold mb-8">Page 2</h1>
      
      <section className="p-6 bg-purple-100 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">You are on Page 2</h2>
        <p className="mb-4">
          Now click the browser back button to go back to Page 1.
        </p>
        <p className="mb-4 text-sm text-gray-600">
          Expected behavior: Should return to the target-section on Page 1 with the hash in the URL.
        </p>
        
        <div className="mt-6 space-y-4">
          <Link 
            href="/" 
            className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
          >
            ← Back to Page 1 (via Link)
          </Link>
          
          <p className="text-sm text-gray-500">
            Or use your browser's back button to test the navigation behavior.
          </p>
        </div>
      </section>
    </div>
  );
}
