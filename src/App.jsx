import "./App.css";

const App = () => {
  return (
    <>
      <div class="max-w-7xl w-full h-screen bg-white p-8 fade-up">
        <h1 className="text-6xl text-center my-4 font-bold text-gray-800">
          About Me
        </h1>
        <div class="flex flex-col md:flex-row items-center gap-10">
          <div class="flex shrink-0">
            <img
              src="https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"
              alt="Manish Kumar"
              class="w-60 h-60 rounded-full border-4 border-blue-500 object-cover shadow-lg float"
            />
          </div>

          <div class="flex-1">
            <h1 class="typing text-4xl font-bold text-gray-800">
              Manish Kumar
            </h1>

            <h2 class="typing text-xl text-blue-600 font-semibold mt-4">
              UI Developer
            </h2>

            <p class="mt-5 text-gray-600 leading-relaxed">
              I am a passionate UI Developer with 2+ years of experience in
              building responsive, user-friendly, and visually appealing web
              applications. I enjoy creating modern interfaces and continuously
              learning new technologies.
            </p>

            <p class="mt-4 text-gray-600 leading-relaxed">
              My expertise includes HTML5, CSS3, JavaScript, React.js, Tailwind
              CSS, Bootstrap, SCSS.
            </p>

            <div class="mt-8">
              <h3 class="text-lg font-semibold text-gray-800 mb-4">Skills</h3>
              <hr />
              <div class="flex flex-wrap gap-3 my-4">
                <span class="px-4 py-2 bg-blue-100 text-blue-700 rounded-full transition duration-300 hover:scale-110 hover:bg-blue-600 hover:text-white">
                  HTML5
                </span>

                <span class="px-4 py-2 bg-teal-100 text-teal-700 rounded-full transition duration-300 hover:scale-110 hover:bg-teal-600 hover:text-white">
                  CSS3
                </span>

                <span class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full transition duration-300 hover:scale-110 hover:bg-gray-600 hover:text-white">
                  JavaScript
                </span>

                <span class="px-4 py-2 bg-purple-100 text-purple-700 rounded-full transition duration-300 hover:scale-110 hover:bg-purple-600 hover:text-white">
                  React.js
                </span>

                <span class="px-4 py-2 bg-orange-100 text-orange-700 rounded-full transition duration-300 hover:scale-110 hover:bg-orange-600 hover:text-white">
                  Tailwind CSS
                </span>

                <span class="px-4 py-2 bg-green-100 text-green-700 rounded-full transition duration-300 hover:scale-110 hover:bg-green-600 hover:text-white">
                  Bootstrap
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
