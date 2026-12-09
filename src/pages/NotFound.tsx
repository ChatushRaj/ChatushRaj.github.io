import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main id="main" className="container-x flex min-h-[80vh] flex-col justify-center pt-24">
      <p className="label text-amber">404</p>
      <h1 className="mt-4 font-display text-6xl">This page does not exist.</h1>
      <Link to="/" className="btn btn-primary mt-10 w-fit">
        Back to the portfolio
      </Link>
    </main>
  )
}
