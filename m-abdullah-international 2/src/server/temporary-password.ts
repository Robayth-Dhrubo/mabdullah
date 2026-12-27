/** Easy to read out on the phone: nothing that looks like something else. */
const SETS = ["ABCDEFGHJKMNPQRSTUVWXYZ", "abcdefghjkmnpqrstuvwxyz", "23456789"];

/** Twelve random characters in three groups, used once and then replaced. */
export function temporaryPassword(): string {
  const alphabet = SETS.join("");
  for (;;) {
    const out: string[] = [];
    while (out.length < 12) {
      const byte = crypto.getRandomValues(new Uint8Array(1))[0]!;
      // Bytes past the last whole round would make early letters likelier.
      if (byte < 256 - (256 % alphabet.length))
        out.push(alphabet[byte % alphabet.length]!);
    }
    const password = out.join("").replace(/(.{4})(?=.)/g, "$1-");
    if (SETS.every((set) => [...set].some((c) => password.includes(c))))
      return password;
  }
}
