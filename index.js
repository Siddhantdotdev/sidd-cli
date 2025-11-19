#! node

import inquirer from "inquirer";

async function main() {
  console.clear();
  console.log(`
========================================
            S I D D H A N T
========================================
`);

  const menu = await inquirer.prompt([
    {
      type: "list",
      name: "choice",
      message: "Select an option:",
      choices: ["About", "Skills", "Projects", "Contact", "Exit"]
    }
  ]);

  console.clear();

  switch (menu.choice) {
    case "About":
      console.log(`
----------------------------------------
                 ABOUT
----------------------------------------
Engineering student | MERN dev
Trying to build cool stuff.
`);
      break;

    case "Skills":
      console.log(`
----------------------------------------
                 SKILLS
----------------------------------------
• HTML, CSS, JavaScript
• React, Node.js, Express
• MongoDB (MERN Stack)
• Git & GitHub
• Basic C, C++, Java
• Learning DSA
`);
      break;

    case "Projects":
      console.log(`
----------------------------------------
               PROJECTS
----------------------------------------
• Projects coming soon...
`);
      break;

    case "Contact":
      console.log(`
----------------------------------------
                CONTACT
----------------------------------------
Email : siddpvt123@gmail.com
GitHub: https://github.com/Siddhantdotdev
`);
      break;

    case "Exit":
      console.log("Goodbye!");
      process.exit(0);
  }

  
  await inquirer.prompt([
    { type: "input", name: "return", message: "Press Enter to go back to menu" }
  ]);

  main();
}

main();
