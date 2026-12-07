
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{
      padding: '20px',
      backgroundColor: '#1e293b',
      display: 'flex',
      gap: '25px'
    }}>
      <Link href="/" style={{ color: 'white' }}>Home</Link>
      <Link href="/about" style={{ color: 'white' }}>About</Link>
      <Link href="/aws-projects" style={{ color: 'white' }}>AWS Projects</Link>
      <Link href="/terraform-projects" style={{ color: 'white' }}>Terraform Projects</Link>
      <Link href="/skills" style={{ color: 'white' }}>Skills</Link>
    </nav>
  );
}
