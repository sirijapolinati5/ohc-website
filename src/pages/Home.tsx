import Hero from '../components/Hero'
import { Audience, BeyondOrganic, Ecosystem, Gallery, Growth, Pillars, Services } from '../components/Sections'

export default function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <Audience />
      <Ecosystem />
      <Growth />
      <Services />
      <Gallery />
      <BeyondOrganic />
    </>
  )
}
