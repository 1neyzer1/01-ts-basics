function printUserInfo(name: string, age: number, email?: string): void {
  console.log(`Name: ${name}, age: ${age}, email: ${email}`);
}

printUserInfo('Olena', 24);
printUserInfo('Maksym', 27, 'maksym@example.com');
