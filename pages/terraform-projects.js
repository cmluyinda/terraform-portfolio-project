
import Head from 'next/head';

const projects = [
  {
    number: '01',
    title: 'AWS Infrastructure with Terraform',
    category: 'Infrastructure as Code',
    description:
      'Practised defining and deploying AWS infrastructure using Terraform configuration files written in HCL.',
    technologies: [
      'Terraform',
      'AWS Provider',
      'HCL',
      'Terraform CLI'
    ],
    learning:
      'Understanding providers, resources, variables, dependencies and the Terraform workflow.'
  },
  {
    number: '02',
    title: 'VPC and Network Infrastructure',
    category: 'AWS Networking',
    description:
      'Built a VPC environment with public and private subnets across multiple Availability Zones, including routing and gateway resources.',
    technologies: [
      'AWS VPC',
      'Public & Private Subnets',
      'Internet Gateway',
      'NAT Gateway',
      'Route Tables'
    ],
    learning:
      'Understanding network segmentation, routing, internet connectivity and high-availability design.'
  },
  {
    number: '03',
    title: 'EC2 and Security Groups',
    category: 'Compute & Security',
    description:
      'Practised provisioning EC2 web servers and configuring security groups to control network access.',
    technologies: [
      'Amazon EC2',
      'Security Groups',
      'SSH',
      'Linux'
    ],
    learning:
      'Understanding instance provisioning, network access rules and how Terraform manages infrastructure changes.'
  },
  {
    number: '04',
    title: 'Terraform State Management',
    category: 'Infrastructure Management',
    description:
      'Worked with Terraform state management and an Amazon S3 backend for storing infrastructure state remotely.',
    technologies: [
      'Terraform State',
      'Amazon S3',
      'Remote Backend',
      'AWS CLI'
    ],
    learning:
      'Understanding why Terraform tracks infrastructure state and how remote state storage supports infrastructure management.'
  }
];

export default function TerraformProjects() {
  return (
    <>
      <Head>
        <title>Terraform Projects | Cloud Engineering Portfolio</title>
        <meta
          name="description"
          content="Hands-on Terraform and AWS Infrastructure as Code projects."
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
            INFRASTRUCTURE AS CODE
          </p>

          <h1 style={{
            color: '#0f172a',
            fontSize: '42px',
            marginBottom: '15px'
          }}>
            Terraform Projects
          </h1>

          <p style={{
            color: '#475569',
            fontSize: '18px',
            lineHeight: '1.8',
            maxWidth: '800px'
          }}>
            Exploring how cloud infrastructure can be defined,
            provisioned and managed through code. These projects
            document my practical learning with Terraform and AWS.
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
            I will continue expanding this portfolio with
            Terraform code samples, GitHub repositories,
            deployment screenshots and infrastructure diagrams.
          </p>
        </section>
      </main>
    </>
  );
}
