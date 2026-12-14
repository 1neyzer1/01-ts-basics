function getMessage(): Promise<string> {
  return new Promise<string>((resolve) => {
    setTimeout(() => resolve('Message received'), 1000);
  });
}

getMessage().then((result: string) => console.log(result));
