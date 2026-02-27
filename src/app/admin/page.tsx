export default function AdminPage() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Total Products', value: '156' },
          { label: 'Total Orders', value: '89' },
          { label: 'Total Revenue', value: '$45,670' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white border p-6 rounded shadow">
            <h3 className="text-gray-600 mb-2">{stat.label}</h3>
            <p className="text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>
      
      <div className="border rounded p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Order ID</th>
              <th className="text-left py-2">Customer</th>
              <th className="text-left py-2">Total</th>
              <th className="text-left py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map((i) => (
              <tr key={i} className="border-b">
                <td className="py-2">#ORD-{i}</td>
                <td className="py-2">Customer {i}</td>
                <td className="py-2">$299</td>
                <td className="py-2">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                    Completed
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}