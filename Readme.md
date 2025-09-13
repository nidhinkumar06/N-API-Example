# N-API Hello World Example

This project demonstrates how to create a simple native "Hello World" addon for Node.js using N-API and the node-addon-api C++ wrapper.

### Prerequisites
Before you begin, you need to have the necessary build tools installed on your system. `node-gyp`, the tool used to build addons, requires a C++ compiler.

#### Windows:

Open PowerShell as an Administrator.

Run `npm install --global windows-build-tools`. This will install Python and the Visual C++ Build Tools.

#### macOS:

Install the Xcode Command Line Tools by running `xcode-select --install` in your terminal.

#### Linux (Debian/Ubuntu):

Run `sudo apt-get install -y build-essential python3` in your terminal.

You will also need `node-gyp` installed, which is included as a dev dependency in `package.json`.

### How to Run This Project

Save the Files: Make sure all four files (hello.cpp, package.json, binding.gyp, and index.js) are in the same directory.

Install Dependencies: Open your terminal in that directory and run:

`npm install`

This command will do two things:

Install the `node-addon-api` and `node-gyp` packages.

Automatically `run node-gyp` rebuild (because of "gypfile": true in package.json) to compile the C++ code into a .node binary file.

Run the Application: Once the installation and build are complete, run:

`npm start`

You should see the following output in your console:

`Hello World from C++!`

### File Breakdown

* `hello.cpp`: This is the core C++ source code. It defines the HelloWorld function that returns a string and an Init function that exports HelloWorld under the name hello.

* `package.json`: Standard Node.js manifest file. It defines the project's dependencies (node-addon-api) and build scripts.

* `binding.gyp`: This is a build configuration file for node-gyp. It tells the compiler which C++ files to compile (sources), what to name the final binary (target_name), and where to find the necessary header files (include_dirs).

* `index.js`: A simple Node.js script that requires the compiled native addon and calls the exported hello() function.