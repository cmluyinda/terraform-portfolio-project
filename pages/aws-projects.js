
import Head from 'next/head';

const projects = [
  {
    number: '01',
    title: 'AWS VPC Network Architecture',
    category: 'AWS Networking',
    description:
      'Designed and deployed a custom Virtual Private Cloud with public and private subnets across two Availability Zones.',
    technologies: [
      'Amazon VPC',
      'Public & Private Subnets',
      'Internet Gateway',
      'Route Tables'
    ],
    learning:
      'Understanding network isolation, subnet design, routing and cloud infrastructure architecture.',
  },
  {
    number: '02',
    title: 'Bastion Host and Private EC2 Instances',
    category: 'AWS Compute & Security',
    description:
      'Created a public bastion host and private EC2 instances. Practised securely connecting through the bastion host to reach private servers.',
    technologies: [
      'Amazon EC2',
      'Security Groups',
      'SSH',
      'Linux'
    ],
    learning:
      'Understanding controlled SSH access, security group rules, private networking and communication between instances.',
  },
  {
    number: '03',
    title: 'Infrastructure as Code with CloudFormation',
    category: 'Infrastructure Automation',
    description:
      'Used AWS CloudFormation templates written in YAML to define and deploy network infrastructure and supporting resources.',
    technologies: [
      'AWS CloudFormation',
      'YAML',
      'Amazon VPC',
      'AWS CLI'
    ],
    learning:
      'Learning how infrastructure can be described, deployed, updated and managed through code.',
  },
  {
    number: '04',
    title: 'Terraform Infrastructure Deployment',
    category: 'Infrastructure as Code',
    description:
      'Practised defining AWS infrastructure using Terraform, including networking resources, route tables, NAT gateways and EC2 instances.',
    technologies: [
      'Terraform',
      'AWS',
      'HCL',
      'S3 Remote State'
    ],
    learning:
      'Understanding declarative infrastructure, Terraform state, planning and applying infrastructure changes.',
  }
];

export default function AWSProjects() {
  return (
    <>
      <Head>
        <title>AWS Projects | Cloud Engineering Portfolio</title>
        <meta
          name="description"
          content="Practical AWS, CloudFormation and Terraform infrastructure projects."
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
            HANDS-ON EXPERIENCE
          </p>

          <h1 style={{
            color: '#0f172a',
            fontSize: '42px',
            marginBottom: '15px'
          }}>
            AWS Projects
          </h1>

          <p style={{
            color: '#475569',
            fontSize: '18px',
            lineHeight: '1.8',
            maxWidth: '800px'
          }}>
            A collection of practical projects documenting my
            experience learning to design, deploy and manage
            cloud infrastructure using Amazon Web Services
            and Infrastructure as Code.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '25px',
            marginTop: '45px'
          }}>
            {projects.map((project) => (
              <article key={project.number} style={{
                background: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                padding: '28px',
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)'
              }}>
                <p style={{
                  color: '#2563eb',
                  fontWeight: '700',
                  fontSize: '14px'
                }}>
                  PROJECT {project.number}
                </p>

                <p style={{
                  color: '#64748b',
                  fontSize: '13px',
                  fontWeight: '600'
                }}>
                  {project.category}
                </p>

                <h2 style={{
                  color: '#0f172a',
                  fontSize: '22px',
                  lineHeight: '1.4'
                }}>
                  {project.title}
                </h2>

                <p style={{
                  color: '#475569',
                  lineHeight: '1.7'
                }}>
                  {project.description}
                </p>

                <h3 style={{
                  color: '#1e40af',
                  fontSize: '15px'
                }}>
                  Technologies
                </h3>

                <ul style={{
                  color: '#475569',
                  lineHeight: '1.9',
                  paddingLeft: '20px'
                }}>
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                <div style={{
                  background: '#eff6ff',
                  padding: '15px',
                  borderRadius: '8px',
                  marginTop: '20px'
                }}>
                  <h3 style={{
                    color: '#1e40af',
                    fontSize: '14px',
                    marginTop: 0
                  }}>
                    What I Learned
                  </h3>

                  <p style={{
                    color: '#475569',
                    fontSize: '14px',
                    lineHeight: '1.7',
                    marginBottom: 0
                  }}>
                    {project.learning}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p style={{
            color: '#64748b',
            marginTop: '40px',
            lineHeight: '1.7'
          }}>
            These projects represent my hands-on learning and
            continuing development in cloud engineering.
            I will continue adding project documentation,
            architecture diagrams and source code as I progress.
          </p>
        </section>
      </main>
    </>
  );
}
