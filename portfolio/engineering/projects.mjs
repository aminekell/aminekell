export const projects = [
  {
    name: 'HirePath', slug: 'hirepath', year: 2026,
    tools: ['Spring Boot', 'React', 'PostgreSQL'], role: 'Team of 5',
    summary: 'The five of us built a recruitment platform where employers manage their profiles and candidates search for companies.',
    problem: 'A candidate might type “nova” when the employer registered as “Nova Labs”. How could we match both spellings and keep half-finished profiles out of the directory?',
    contribution: 'We connected React onboarding forms to a Spring Boot service through a NestJS gateway. Each company profile belongs to an account. Employers can save their details, update their logo and manage their public profile.',
    constraint: 'We filtered completed profiles in PostgreSQL before splitting the results into pages. Our JPQL query compares both names in lowercase and looks for the search term anywhere in the company name. An empty search includes every completed profile.',
    learning: 'A page of two companies can mean two matches or the first two of many. We returned the total match count, page count and navigation flags alongside the results so the directory could tell those cases apart.',
    evidence: 'We checked both the account role and the company owner before allowing changes. For logos, we checked the file type, decoded the image and enforced a 5 MiB limit before storing JPEG or PNG files in MinIO.'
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
