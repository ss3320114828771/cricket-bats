export default function DirectionsPage() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">How to Find Us</h1>
      
      <div className="space-y-6">
        <div className="border p-4 rounded">
          <h2 className="text-xl font-semibold mb-2">By Car</h2>
          <p>Take Highway 101 to Exit 45. Follow signs to Sports City.</p>
        </div>
        
        <div className="border p-4 rounded">
          <h2 className="text-xl font-semibold mb-2">By Public Transport</h2>
          <p>Metro Line 2 to Sports Station. Then 5 min walk.</p>
        </div>
        
        <div className="border p-4 rounded">
          <h2 className="text-xl font-semibold mb-2">Parking</h2>
          <p>Free parking available behind the store.</p>
        </div>
        
        <div className="bg-gray-100 p-4 rounded h-64 flex items-center justify-center">
          <p>Map Location</p>
        </div>
      </div>
    </main>
  )
}