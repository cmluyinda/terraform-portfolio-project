
import Head from 'next/head';

const skillGroups = [
  {
    title: 'Cloud Computing – AWS',
    description: 'Practical learning in Amazon Web Services.',
    skills: [
      'Amazon VPC',
      'EC2 Instances',
      'S3 Storage',
      'Subnets and Route Tables',
      'Internet Gateway',
      'NAT Gateway',
      'Security Groups',
      'AWS CloudFormation'
    ]
  },
  {
    title: 'Infrastructure as Code',
    description: 'Defining and managing cloud infrastructure through code.',
    skills: [
      'Terraform',
      'HCL',
      'Terraform Providers',
      'Terraform Resources',
      'Terraform State',
      'S3 Remote Backend',
      'YAML'
    ]
  },
  {
    title: 'Linux and DevOps Tools',
    description: 'Command-line tools and development workflows.',
    skills: [
      'Linux Administration',
      'Bash Commands',
      'SSH',
      'Git',
      'GitHub',
      'VS Code',
      'AWS CLI'
    ]
  },
  {
    title: 'Web Technologies',
    description: 'Previous IT experience and ongoing web development practice.',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'Joomla CMS',
      'Next.js',
      'React',
      'Website Design'
    ]
  }
];

export default function Skills() {
  return (
    <>
      <Head>
        <title>Skills & Technologies | Cloud Engineering Portfolio</title>
        <meta
          name="description"
          content="Technical skills and technologies I am learning and developing across AWS, Terraform, Linux, DevOps and web development."
        />
      </Head>

      <main style={{
        background: '#f8fafc',
        minHeight: '80vh',
        padding: '65px 8%'
      }}>
        <section style={{
          maxWidth: '1100px',
          margin: '0 auto'
        }}>
          <p style={{
            color: '#2563eb',
            fontWeight: '700',
            letterSpacing: '2px'
          }}>
            MY TECHNICAL TOOLKIT
          </p>

          <h1 style={{
            color: '#0f172a',
            fontSize: '42px',
            marginBottom: '15px'
          }}>
            Skills & Technologies
          </h1>

          <p style={{
            color: '#475569',
            fontSize: '18px',
            lineHeight: '1.8',
            maxWidth: '800px'
          }}>
            Technologies I have worked with and skills I am
            continuing to develop through practical exercises,
            projects and professional learning.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '25px',
            marginTop: '45px'
          }}>
            {skillGroups.map((group) => (
              <article key={group.title} style={{
                background: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                padding: '28px',
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)'
              }}>
                <h2 style={{
                  color: '#1e40af',
                  fontSize: '21px'
                }}>
                  {group.title}
                </h2>

                <p style={{
                  color: '#64748b',
                  lineHeight: '1.6',
                  fontSize: '14px'
                }}>
                  {group.description}
                </p>

                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  marginTop: '20px'
                }}>
                  {group.skills.map((skill) => (
                    <li key={skill} style={{
                      color: '#334155',
                      padding: '10px 12px',
                      marginBottom: '8px',
                      background: '#f1f5f9',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}>
                      ✓ {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <p style={{
            color: '#64748b',
            marginTop: '40px',
            lineHeight: '1.7'
          }}>
            My technical capabilities are continuously evolving
            as I complete more hands-on projects and gain
            experience with cloud technologies.
          </p>
        </section>
      </main>
    </>
  );
}
