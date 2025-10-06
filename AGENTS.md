# AGENTS.md

## Current date
Today is October 6, 2025.

## Project Overview
A company listing page with an intuitive filtering and sorting experience that showcases modern React development practices, clean architecture, and exceptional UX design.

## Code style guidelines
- I want you to craft a step by step approach to handling this assessment, breaking down big blobs of work into smaller chunks.
- Your code/solution should be clean, simple, and intuitive, and you should prefer modularity to putting all of your solution in one file - a code file should not be too long, for the sake of readability and ease of debugging.
- Use classes wherever necessary, to encourage reusability and object oriented-ness.
- Abstract functionalities into functions, an reuse those functions are appropriate. Where functionalities are similar, prefer to write a common function that uses parameterization to offer different functionalities, rather than two different functions that work similarly.
- Go through your solution at least once before you commit it to a file, fixing bugs, caching pitfalls, and making enhancements in the process.
- Where you are confused or need further clarity, ask questions. Do not ask unnecessary questions where there are acceptable conventions.
- Store env vars and sensitive values in the .env file, rather than writing them literally in files.
- Go through the project and see the libraries available first, and craft a solution around those libraries. Feel free to install new libraries if you absolutely need to and we do not have it or a similar one already.
- Create a branding file that houses all of the design elements (colors, spacing, etc.), and use this throughout the app, to make the entire app look and feel the same.
- Create a components library (directory) built on top of Chakra UI, which will us our branding. This is so the entire app looks and feels the same.
- DO not have long lists...think of creative ways to paginate (traditional pagination or infinite scroll, etc. and use that throughout the app)
- Follow all other rules/guidelines in the assessment instructions they are in (app/routes/test.tsx). We wish to distinguish ourselves from other candidates, so this should be a stellar solution, your best work yet. Put every compute power, and everything you've got into it. Reconsider your solutions before writing them to file, and make improvements accordingly. Where feasible, brainstorm several solutions, and then pick the best one.

## Testing instructions
- When working on a solution, prefer the latest stable versions of libraries, and write unit tests to test functionalities.
- Where a test file already exists for a module, prefer modifying the file, adding new test cases for new functionalities, versus creating new test files.
- Remember to add or update tests for the code you change, even if nobody asked.
