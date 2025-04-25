import Image from 'next/image';

export default function Home() {
  return (
    <div className="container mx-auto py-12">
      <div className="flex items-center justify-center mb-8">
        <Image
          src="/profile.jpg"
          alt="Profile"
          width={150}
          height={150}
          className="rounded-full mr-8 shadow-lg"
        />
        <div>
          <h1 className="text-4xl lobster font-bold mb-4 text-center">Yaduraj Jagadeesan</h1>
          <p className="text-lg text-center text-gray-400">Software Engineer | AI Enthusiast | Full-Stack Developer</p>
        </div>
      </div>
      <section className="bg-secondary rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-semibold mb-4">Professional Summary</h2>
        <p className="text-gray-400">
          A highly motivated and skilled software engineer with a passion for developing innovative solutions.
          Proficient in full-stack development, AI technologies, and cloud computing.
          Seeking challenging opportunities to leverage technical expertise and contribute to impactful projects.
        </p>
      </section>
    </div>
  );
}



