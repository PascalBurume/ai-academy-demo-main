import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 dark:bg-slate-950 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Master AI Engineering with{" "}
                <span className="text-blue-400">AIAcademy</span>
              </h1>
              <p className="text-xl mb-8 text-slate-200">
                Learn cutting-edge AI skills from industry experts. Build
                real-world projects and advance your career in artificial
                intelligence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/courses"
                  className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors text-center"
                >
                  Explore Courses
                </Link>
                <Link
                  href="/signup"
                  className="px-6 py-3 border border-white hover:bg-white hover:text-slate-900 text-white font-semibold rounded-lg transition-colors text-center"
                >
                  Join Now
                </Link>
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="relative h-64 md:h-96 w-full">
                {/* You can add an image here if needed */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900 dark:text-white">
            Why Learn with AIAcademy?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg shadow-md">
              <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-blue-600 dark:text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 dark:text-white">
                Expert-Led Courses
              </h3>
              <p className="text-slate-700 dark:text-slate-300">
                Learn from industry professionals working at top AI companies
                who share real-world knowledge and practical insights.
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg shadow-md">
              <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-blue-600 dark:text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 dark:text-white">
                Hands-On Projects
              </h3>
              <p className="text-slate-700 dark:text-slate-300">
                Build practical AI applications that you can add to your
                portfolio, demonstrating your skills to potential employers.
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg shadow-md">
              <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-blue-600 dark:text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 dark:text-white">
                Mentor Support
              </h3>
              <p className="text-slate-700 dark:text-slate-300">
                Get personalized guidance from mentors who help you overcome
                challenges and accelerate your learning journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Preview Section */}
      <section className="py-16 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold dark:text-white">
              Featured Courses
            </h2>
            <Link
              href="/courses"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-semibold"
            >
              View All Courses
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Sample course cards - these would typically come from your database */}
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow overflow-hidden border border-transparent dark:border-slate-700">
              <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-500 relative">
                <div className="absolute bottom-0 left-0 bg-blue-600 text-white px-3 py-1 text-sm font-semibold">
                  Beginner
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 dark:text-white">
                  Introduction to Machine Learning
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Learn the fundamentals of machine learning algorithms and
                  implementations.
                </p>
                <Link
                  href="/courses/intro-machine-learning"
                  className="text-blue-600 font-semibold hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Learn More →
                </Link>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow overflow-hidden border border-transparent dark:border-slate-700">
              <div className="h-48 bg-gradient-to-r from-yellow-400 to-orange-500 relative">
                <div className="absolute bottom-0 left-0 bg-yellow-600 text-white px-3 py-1 text-sm font-semibold">
                  Intermediate
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 dark:text-white">
                  Deep Learning with PyTorch
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Master deep learning concepts and build neural networks with
                  PyTorch.
                </p>
                <Link
                  href="/courses/deep-learning-pytorch"
                  className="text-blue-600 font-semibold hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Learn More →
                </Link>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow overflow-hidden border border-transparent dark:border-slate-700">
              <div className="h-48 bg-gradient-to-r from-red-500 to-pink-500 relative">
                <div className="absolute bottom-0 left-0 bg-red-600 text-white px-3 py-1 text-sm font-semibold">
                  Advanced
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 dark:text-white">
                  Large Language Models
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Learn to build, fine-tune and deploy large language models for
                  production.
                </p>
                <Link
                  href="/courses/large-language-models"
                  className="text-blue-600 font-semibold hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your AI Journey?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-blue-100">
            Join thousands of students who are already building the future with
            AIAcademy.
          </p>
          <Link
            href="/signup"
            className="px-8 py-4 bg-white text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-100 font-bold rounded-lg text-lg inline-block transition-colors"
          >
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
