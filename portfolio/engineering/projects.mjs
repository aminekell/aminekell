export const projects = [
  {
    name: 'HirePath', slug: 'hirepath', year: 2026,
    tools: ['Spring Boot', 'React', 'PostgreSQL'], role: 'Team developer',
    summary: 'I built the company profiles and searchable directory for a recruitment platform, from the React forms to the database.',
    problem: 'How can people find companies by name while giving only authorized account owners the ability to change their profiles?',
    contribution: 'I built the company features in a Spring Boot microservice. I linked each company to an account and implemented onboarding, profile retrieval, edits and deletion with Spring Data JPA and PostgreSQL. On the frontend, I connected reusable React forms to typed Axios requests and added upload progress.',
    constraint: 'The directory needed accurate counts without loading every company into the browser. I used a case-insensitive JPQL query with server-side pagination. Each response includes the result count and page metadata.',
    learning: 'An edit form can validate fields, but the server still needs to decide who may change a record. I added role and ownership checks to the NestJS gateway for updates, uploads and deletion.',
    evidence: 'I checked the MIME type, decoded the image and enforced a 5 MiB limit before storing JPEG and PNG files in MinIO. When a company was deleted, I also removed its stored objects.'
  },
  {
    name: 'Minishell', slug: 'minishell', year: 2025, repo: '42-minishell',
    tools: ['C', 'Unix', 'Readline'], role: 'Team developer',
    summary: 'A Unix shell that runs commands, connects them with pipes and redirects their output.',
    problem: 'How should a shell handle a command like echo "hello" | wc -c? It has to preserve the quoted string and pass the output of one program to the next.',
    contribution: 'I worked with zaissi on this 42 project. We wrote the tokenizer that distinguishes quoted text from shell operators and implemented expansion for environment variables and the previous command’s exit status. I fixed the Linux startup behavior and corrected the byte count for the exit message so the shell would stop writing an extra null byte.',
    constraint: 'A pipeline connects separate processes. If a process keeps the write end of a pipe open, the reader can wait indefinitely.',
    learning: 'To work out why a pipeline hangs, trace each file descriptor back to its owner. Closing unused pipe ends lets the reader detect the end of the input.',
    evidence: 'Build with make and run ./minishell. Enter echo "hello" | wc -c and check for 6 bytes, including the newline.'
  },
  {
    name: 'ft_irc', slug: 'irc', year: 2025, repo: '42-ft-irc',
    tools: ['C++98', 'Sockets', 'Linux'], role: 'Team developer',
    summary: 'An IRC server that lets multiple clients join channels, send messages and moderate conversations.',
    problem: 'What happens when one chat participant stops sending data while everyone else is still talking?',
    contribution: 'We implemented client registration and command dispatch for our team’s C++98 IRC server. The server routes messages and implements channel controls such as INVITE, TOPIC and KICK. The repository also credits Mohamed-Amine Boulaghzalat and kben-tou.',
    constraint: 'Waiting for input from one socket can delay every other client. The server uses nonblocking sockets and poll() to check which connections are ready.',
    learning: 'The important distinction is between a socket being ready and a complete command being available. A single message can arrive across several reads.',
    evidence: 'Run make, then start ./ircserv 6667 local-demo-password locally. Connect two IRC clients to localhost on port 6667 using that password. Join the same channel and send a message from each client.'
  },
];
