export default function Home() {
  return (
    <main className="min-h-screen px-6 py-12 max-w-4xl mx-auto">
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Tushar Trivedi</h1>
        <p className="text-lg text-gray-600">
          Software Development Engineer | Backend & Cloud
        </p>
        <p className="mt-4 text-gray-700">
          I’m a software engineer with 4+ years of experience building backend
          systems and cloud-native platforms using Java, Spring Boot,
          Kubernetes, and Azure.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Experience</h2>

        <div className="mb-6">
          <h3 className="font-semibold">Lowe’s India — SDE II</h3>
          <p className="text-sm text-gray-600">2022 – Present</p>
          <ul className="list-disc ml-5 mt-2 text-gray-700">
            <li>
              Building backend services for customer communication platforms
              handling high-volume email and SMS notifications.
            </li>
            <li>
              Working with Spring Boot, Kafka, PostgreSQL, MongoDB, and
              Kubernetes.
            </li>
            <li>
              Managing and scaling cloud-native systems used across retail
              stores.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Nagarro — SDE I</h3>
          <p className="text-sm text-gray-600">2021 – 2022</p>
          <ul className="list-disc ml-5 mt-2 text-gray-700">
            <li>
              Developed microservices using Java and Spring Boot.
            </li>
            <li>
              Worked on system design, testing, and cloud deployments.
            </li>
          </ul>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Skills</h2>
        <p className="text-gray-700">
          Java, Spring Boot, Microservices, Kubernetes, Docker, Azure, Kafka,
          PostgreSQL, MongoDB
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Contact</h2>
        <p className="text-gray-700">
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/tushartt523/"
            className="text-blue-600 underline"
            target="_blank"
          >
            linkedin.com/in/tushartt523
          </a>
        </p>
        <p className="text-gray-700">
          Email: tushartrivedi523@gmail.com
        </p>
      </section>
    </main>
  );
}
