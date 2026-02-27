export default function AboutPage() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">About Us</h1>
      
      <div className="space-y-4">
        <p>
          Welcome to Hafiz Sajid Cricket Sports - your trusted partner for premium cricket equipment.
        </p>
        
        <p>
          <strong>Administrator:</strong> Hafiz Sajid Syed<br />
          <strong>Email:</strong> hafiz.sajid@gmail.com
        </p>
        
        <div className="bg-yellow-50 p-4 rounded">
          <h2 className="text-xl font-semibold mb-2">Health Importance</h2>
          <p>
            Cricket promotes physical fitness, mental wellbeing, and teamwork. 
            Stay active, stay healthy!
          </p>
        </div>
      </div>
    </main>
  )
}