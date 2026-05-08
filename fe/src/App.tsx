import { ParkingProvider } from './context/ParkingContext'
import { AppRouter } from './router'

export default function App() {
  return (
    <ParkingProvider>
      <AppRouter />
    </ParkingProvider>
  )
}
