import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import { Navbar } from '../components/Navbar/Navbar'
import { HomePage } from '../pages/HomePage/HomePage'
import { BookingPage } from '../pages/BookingPage/BookingPage'
import { BookingDetailPage } from '../pages/BookingDetailPage/BookingDetailPage'

function Layout() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans text-white">
      <Navbar />
      <Outlet />
    </div>
  )
}

function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center py-32">
      <p className="text-6xl">404</p>
      <p className="mt-4 text-slate-400">Page not found</p>
    </main>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true,                          element: <HomePage /> },
      { path: 'booking/:slotId',              element: <BookingPage /> },
      { path: 'booking-detail/:bookingId',    element: <BookingDetailPage /> },
      { path: '*',                            element: <NotFound /> },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
