export default function ContactPage() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      
      <div className="max-w-md">
        <form className="space-y-4">
          <div>
            <label className="block mb-1">Name</label>
            <input type="text" className="w-full border p-2 rounded" />
          </div>
          
          <div>
            <label className="block mb-1">Email</label>
            <input type="email" className="w-full border p-2 rounded" />
          </div>
          
          <div>
            <label className="block mb-1">Message</label>
            <textarea rows={4} className="w-full border p-2 rounded"></textarea>
          </div>
          
          <button className="px-4 py-2 bg-blue-500 text-white rounded">
            Send Message
          </button>
        </form>
        
        <div className="mt-8">
          <h2 className="font-semibold mb-2">Store Information</h2>
          <p>Email: hafiz.sajid@gmail.com</p>
          <p>Phone: +1 234 567 890</p>
          <p>Address: 123 Cricket Street, Sports City</p>
        </div>
      </div>
    </main>
  )
}