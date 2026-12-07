
import Head from 'next/head';

export default function About() {
  return (
    <>
      <Head>
        <title>About Me | Cloud Engineering Portfolio</title>
        <meta
          name="description"
          content="Learn about my professional background and journey into cloud and DevOps engineering."
        />
      </Head>

      <main style={{
        background: '#f8fafc',
        minHeight: '80vh',
        padding: '70px 8%'
      }}>
        <section style={{
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          <p style={{
            color: '#2563eb',
            fontWeight: '700',
            letterSpacing: '2px'
          }}>
            MY PROFESSIONAL JOURNEY
          </p>

          <h1 style={{
            color: '#0f172a',
            fontSize: '42px'
          }}>
            About Me
          </h1>

          <p style={{
            color: '#475569',
            fontSize: '19px',
            lineHeight: '1.8'
          }}>
            I am an aspiring Cloud and DevOps Engineer with
            a background in website design and web technologies.
            My journey combines previous IT experience with
            a growing interest in cloud infrastructure,
            automation and modern technology.
          </p>

          <h2 style={{ color: '#1e40af', marginTop: '40px' }}>
            My IT Foundation
          </h2>

          <p style={{
            color: '#475569',
            lineHeight: '1.8'
          }}>
            My earlier IT experience involved website design,
            HTML, CSS and working with content management
            systems, particularly Joomla. This gave me a
            foundation in web technologies and an understanding
            of how websites are developed and managed.
          </p>

          <h2 style={{ color: '#1e40af', marginTop: '35px' }}>
            My Cloud Engineering Journey
          </h2>

          <p style={{
            color: '#475569',
            lineHeight: '1.8'
          }}>
            I am now expanding my technical capabilities through
            hands-on learning in Amazon Web Services (AWS),
            Linux, Terraform and DevOps practices.
          </p>

          <p style={{
            color: '#475569',
            lineHeight: '1.8'
          }}>
            My practical learning includes building cloud
            networks, configuring virtual servers, managing
            infrastructure as code and understanding how
            cloud applications are deployed.
          </p>

          <h2 style={{ color: '#1e40af', marginTop: '35px' }}>
            My Professional Direction
          </h2>

          <p style={{
            color: '#475569',
            lineHeight: '1.8'
          }}>
            My goal is to grow into a skilled Cloud and DevOps
            Engineer, capable of designing, deploying and
            maintaining reliable cloud infrastructure.
            I am committed to continuous learning and building
            practical solutions that demonstrate my abilities.
          </p>

          <a href="/aws-projects" style={{
            display: 'inline-block',
            marginTop: '25px',
            padding: '14px 24px',
            background: '#2563eb',
            color: 'white',
            borderRadius: '8px',
            fontWeight: '600'
          }}>
            Explore My Projects →
          </a>
        </section>
      </main>
    </>
  );
}
