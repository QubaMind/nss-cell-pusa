// Minimal Firebase config stub for build
// Replace with your real Firebase config and initialization


export const auth = {
  signInWithEmailAndPassword: async (email: string, password: string) => ({}),
  signOut: async () => {},
  onAuthStateChanged: (cb: any) => cb({ id: '1', name: 'Test User', email: 'test@example.com', firstName: 'Test', role: 'admin' })
};
