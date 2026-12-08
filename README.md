# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Installing Node on Stout Computers

If you are using a personal computer that is not part of the stout system, you should be able to install node normal from the website:

 - [node.js](https://nodejs.org/en/download)

This will not work on a stout computer so use this link instead:

 - [nvm-windows](https://nvm-windows.com)

Install the setup.exe file for the latest full release version and run it
If you have node.js installed on your stout computer and it does not work, you will have to remove the node.js program from your computer.
Do this by going to "add or remove programs" in system settings and remove node.js. Restart visual studios and it should work. 
Before you will be able to run the project, you must run the command "npm install latest" in the terminal

Then to run, enter the command "npm run dev"

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## PostgresSQL and PGAdmin 

PostgresSql download link:

 - [postgresSQL](https://www.postgresql.org/download/)

PGAdmin is a tool for programming with postgresSQL made by the same people:

 - [pgadmin](https://www.postgresql.org/ftp/pgadmin/pgadmin4/v9.18/windows/)

The install process is lengthy and involves a lot of different menus so think carefully about it as you go through

Other node packages that need to be installed to use this code locally:

 - npm install pg
 - npm install express

Other node packages that need to be installed to use this code locally:

 - npm install pg (postgresql)
 - npm install express (backend for node)
 - npm install bcrypt (password hashing method)
 - npm install express dotenv (loads assets from .env)
 - npm install jsonwebtoken (api authorization for user functionality)
 - npm install jwt-decode (decoding tool for web tokens)
 - npm install obscenity (profanity detection)
 - npm install cors (cross origin requests)
 - npm install express-fileupload (for uploading files more easily)

