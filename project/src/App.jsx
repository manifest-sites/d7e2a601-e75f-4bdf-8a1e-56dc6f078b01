import Monetization from './components/monetization/Monetization'
import Calculator from './components/Calculator'
import { Button } from 'antd'

function App() {
  const handleLogout = async () => {
    try {
      const response = await fetch('https://db.madewithmanifest.com/auth/logout', {
        method: 'POST',
        credentials: 'include',
      })
      
      if (response.ok) {
        // Reload the page or redirect to login
        window.location.reload()
      } else {
        console.error('Logout failed')
      }
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  return (
    <Monetization>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 relative">
        <Button 
          onClick={handleLogout}
          className="absolute top-4 right-4"
          type="primary" 
          danger
        >
          Logout
        </Button>
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-8">Simple Calculator</h1>
          <Calculator />
        </div>
      </div>
    </Monetization>
  )
}

export default App