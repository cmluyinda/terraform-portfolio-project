
import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <>
      <Head>
        <title>Cloud & DevOps Portfolio | Charles Mukasa</title>
        <meta
          name="description"
          content="My practical journey in AWS, Terraform, Linux and DevOps engineering."
        />
      </Head>

      <main className={styles.container}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>
            CLOUD • AWS • TERRAFORM • DEVOPS
          </p>

          <h1 className={styles.title}>
            Building My Future in
            <span> Cloud Engineering</span>
          </h1>

          <p className={styles.description}>
            Welcome to my professional portfolio. I am developing
            practical skills in AWS, Terraform, Linux and DevOps
            through hands-on projects and continuous learning.
          </p>

          <div className={styles.actions}>
            <a href="/aws-projects" className={styles.primaryButton}>
              Explore My Projects
            </a>

            <a href="/about" className={styles.secondaryButton}>
              About Me
            </a>
          </div>
        </section>

        <section className={styles.projects}>
          <h2>What I Am Building</h2>

          <div className={styles.grid}>
            <a href="/aws-projects" className={styles.card}>
              <h3>AWS Projects</h3>
              <p>
                Practical cloud infrastructure using AWS services,
                networking and EC2.
              </p>
            </a>

            <a href="/terraform-projects" className={styles.card}>
              <h3>Terraform Projects</h3>
              <p>
                Infrastructure as Code, automation and
                repeatable cloud deployments.
              </p>
            </a>

            <a href="/skills" className={styles.card}>
              <h3>Skills & Technologies</h3>
              <p>
                My developing technical skills across Linux,
                AWS, Terraform, Git and DevOps.
              </p>
            </a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Charles Mukasa. Cloud Engineering Journey.</p>
      </footer>
    </>
  );
}
