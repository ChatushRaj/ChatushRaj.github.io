import { person } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col gap-3 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {person.firstName} {person.lastName}. All rights reserved.</p>
        <p>Built with React, Three.js and GSAP · Frankfurt am Main</p>
      </div>
    </footer>
  )
}
