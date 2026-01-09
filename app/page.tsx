import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-8">Page 1 - Home</h1>
      
      {/* Top section with anchor link */}
      <section className="mb-8 p-6 bg-blue-100 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">Top Section</h2>
        <p className="mb-4">Click the link below to scroll to the target section:</p>
        <a 
          href="#target-section" 
          className="text-blue-600 underline hover:text-blue-800 font-medium"
        >
          Jump to Target Section (#target-section)
        </a>
      </section>

      {/* Spacer to make scrolling visible */}
      <div className="h-[100vh] bg-gray-100 flex items-center justify-center rounded-lg mb-8">
        <p className="text-gray-500 text-xl">Scroll spacer - 100vh height</p>
      </div>

      {/* Target section with link to page 2 */}
      <section 
        id="target-section" 
        className="p-6 bg-green-100 rounded-lg min-h-[50vh]"
      >
        <h2 className="text-2xl font-semibold mb-4">Target Section</h2>
        <p className="mb-4">You scrolled here via the anchor link!</p>
        <p className="mb-4">Now click the link below to go to Page 2:</p>
        <Link 
          href="/page2" 
          className="inline-block px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
        >
          Go to Page 2 →
        </Link>
        <p className="mt-4 text-sm text-gray-600">
          After clicking, use the browser back button to test if there are any issues.
        </p>
      </section>

      {/* Extra content at the bottom */}
      <div className="h-[50vh] mt-8 bg-gray-200 flex items-center justify-center rounded-lg">
        <p className="text-gray-500">Bottom of page</p>
      </div>
    </div>
  );
}
