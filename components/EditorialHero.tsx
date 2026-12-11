import Image from 'next/image'

export default function EditorialHero() {
  return (
    <header className="editorial-hero">
      <div className="editorial-hero-copy">
        <p className="editorial-kicker">2026 KRA tax bands</p>
        <h1>Kenya PAYE &amp; Net Salary Calculator</h1>
        <p className="editorial-deck">Enter your gross monthly pay to see what you take home after PAYE, NSSF, SHIF and Housing Levy.</p>
        <a className="editorial-jump" href="#salary-calculator">Go to salary calculator <span aria-hidden="true">↘</span></a>
      </div>
      <div className="editorial-art">
        <Image src="/brand/paye-nairobi-collage.webp" alt="" width={1024} height={1024} sizes="(max-width: 767px) 1px, 50vw" />
      </div>
    </header>
  )
}
